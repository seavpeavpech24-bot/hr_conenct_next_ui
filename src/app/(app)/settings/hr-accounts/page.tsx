'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import { HRAccount } from '@/lib/types';
import { mockHRAccounts } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

// Assume we get the logged-in user from a session.
// For this mock, we'll just take the first account.
const getLoggedInHRAccount = (): HRAccount => {
  return mockHRAccounts[0];
};

const formSchema = z.object({
  email: z.string().email(),
  companyName: z.string().min(2, {
    message: 'Company name must be at least 2 characters.',
  }),
  appPassword: z.string().optional(),
});

export default function HRAccountsPage() {
  const [account, setAccount] = useState<HRAccount>(getLoggedInHRAccount());

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: account.email,
      companyName: account.companyName,
      appPassword: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const updatedAccount: HRAccount = {
      ...account,
      ...values,
      appPassword: values.appPassword || account.appPassword,
    };
    
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 500));

    setAccount(updatedAccount);

    toast({
      title: 'Account Updated',
      description: 'Your HR account details have been successfully updated.',
    });
    
    form.reset({
        ...form.getValues(),
        appPassword: ''
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">HR Account Settings</h1>
        <p className="text-muted-foreground">
          Manage your email and company details for sending applicant communications.
        </p>
      </div>

      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Your Details</CardTitle>
              <CardDescription>
                This information is used to send emails to applicants. Your App Password is stored securely and not displayed here.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gmail Address</FormLabel>
                      <FormControl>
                        <Input placeholder="hr.account@gmail.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Company Inc." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Separator />
               <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Update Your App Password</AlertTitle>
                <AlertDescription>
                  To change the password for sending emails, enter a new 16-character Gmail App Password below. Leave it blank to keep your existing password.
                </AlertDescription>
              </Alert>
              <FormField
                control={form.control}
                name="appPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New App Password (Optional)</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="•••• •••• •••• ••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="border-t px-6 py-4">
              <Button type="submit">Save Changes</Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
