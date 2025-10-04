'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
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
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info } from 'lucide-react';

const formSchema = z.object({
  email: z.string().email(),
  companyName: z.string().min(2, {
    message: 'Company name must be at least 2 characters.',
  }),
  appPassword: z.string().length(16, 'App Password must be exactly 16 characters long.'),
});

type AddAccountFormProps = {
  onSuccess: (account: HRAccount) => void;
  setOpen: (open: boolean) => void;
};

export function AddAccountForm({ onSuccess, setOpen }: AddAccountFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      companyName: '',
      appPassword: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const newAccount: HRAccount = {
      id: new Date().toISOString(),
      ...values,
    };
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    onSuccess(newAccount);
    toast({
      title: 'HR Account Added',
      description: `The account for ${values.email} has been added.`,
    });
    setOpen(false);
  }

  return (
    <>
      <Alert className="mb-4">
        <Info className="h-4 w-4" />
        <AlertTitle>What is an App Password?</AlertTitle>
        <AlertDescription>
          Gmail App Passwords let you send emails securely. You can generate one in your Google Account → Security → App Passwords. It's a 16-character code.
        </AlertDescription>
      </Alert>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
          <FormField
            control={form.control}
            name="appPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>App Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="•••• •••• •••• ••••" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Add Account</Button>
          </div>
        </form>
      </Form>
    </>
  );
}
