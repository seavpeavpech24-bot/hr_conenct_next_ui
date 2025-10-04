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
  appPassword: z.string().optional().refine(val => !val || val.length === 16, {
    message: 'App Password must be exactly 16 characters long.'
  }),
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
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>HR Account</CardTitle>
            <CardDescription>
              Manage your email and company details for sending applicant communications.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Gmail Address (Read-only)</FormLabel>
                  <FormControl>
                    <Input placeholder="hr.account@gmail.com" {...field} readOnly className="bg-muted/50" />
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
            <Separator />
              <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>Set Your App Password</AlertTitle>
              <AlertDescription>
                To send emails, you must generate a 16-character Google App Password. Leave this field blank to keep your existing password. See the{' '}
                <a 
                    href="https://support.google.com/accounts/answer/185833" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-semibold text-primary underline hover:text-primary/80"
                >
                    support page
                </a> for help.
              </AlertDescription>
            </Alert>
            <FormField
              control={form.control}
              name="appPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New App Password</FormLabel>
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
  );
}
