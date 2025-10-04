'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { Upload } from 'lucide-react';
import { Applicant, JobPosition } from '@/lib/types';

const formSchema = z.object({
  fullName: z.string().min(2, {
    message: 'Full name must be at least 2 characters.',
  }),
  email: z.string().email(),
  phone: z.string().min(10, {
    message: 'Phone number must be at least 10 digits.',
  }),
  jobTitle: z.string({ required_error: 'Please select a job position.' }).min(1),
  status: z.enum(['Pending', 'Approved', 'Rejected', 'Interviewing']),
  notes: z.string().optional(),
  cv: z.any().optional(),
});

type AddApplicantFormProps = {
  applicantToEdit?: Applicant;
  onSuccess: (applicant: Applicant) => void;
  setOpen: (open: boolean) => void;
  jobPositions: JobPosition[];
};

export function AddApplicantForm({ applicantToEdit, onSuccess, setOpen, jobPositions }: AddApplicantFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: applicantToEdit ? {
      ...applicantToEdit,
      notes: applicantToEdit.notes || '',
    } : {
      fullName: '',
      email: '',
      phone: '',
      jobTitle: '',
      status: 'Pending',
      notes: '',
    },
  });

  const isEditMode = !!applicantToEdit;

  useEffect(() => {
    if (applicantToEdit) {
      form.reset(applicantToEdit);
    }
  }, [applicantToEdit, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const applicantData: Applicant = {
      id: isEditMode ? applicantToEdit.id : new Date().toISOString(),
      ...values,
      cvUrl: values.cv ? URL.createObjectURL(values.cv[0]) : applicantToEdit?.cvUrl,
    };
    
    await new Promise(resolve => setTimeout(resolve, 500));

    onSuccess(applicantData);
    toast({
      title: isEditMode ? 'Applicant Updated' : 'Applicant Added',
      description: `${values.fullName}'s information has been ${isEditMode ? 'updated' : 'added'}.`,
    });
    setOpen(false);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="john.doe@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input placeholder="123-456-7890" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="jobTitle"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Job Position</FormLabel>
               <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a job position" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {jobPositions.map((position) => (
                    <SelectItem key={position.id} value={position.title}>
                      {position.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Interviewing">Interviewing</SelectItem>
                    <SelectItem value="Approved">Approved</SelectItem>
                    <SelectItem value="Rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Notes</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Any relevant notes about the applicant..."
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="cv"
          render={({ field }) => (
            <FormItem>
              <FormLabel>CV / Resume</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={(e) => field.onChange(e.target.files)}
                  />
                  <div className="flex items-center justify-center w-full h-24 border-2 border-dashed rounded-lg border-input bg-background/50 hover:bg-accent">
                    <div className="text-center">
                      <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                      <p className="mt-2 text-sm text-muted-foreground">
                        {applicantToEdit?.cvUrl ? 'Upload new CV to replace' : 'Drag & drop or click to upload'}
                      </p>
                    </div>
                  </div>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">{isEditMode ? 'Save Changes' : 'Add Applicant'}</Button>
        </div>
      </form>
    </Form>
  );
}
