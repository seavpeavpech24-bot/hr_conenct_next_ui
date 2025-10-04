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
import { JobPosition } from '@/lib/types';
import {
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

const formSchema = z.object({
  title: z.string().min(2, {
    message: 'Position title must be at least 2 characters.',
  }),
});

type JobPositionsManagementProps = {
  positions: JobPosition[];
  onAddPosition: (position: JobPosition) => void;
};

export function JobPositionsManagement({ positions, onAddPosition }: JobPositionsManagementProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const newPosition: JobPosition = {
      id: new Date().toISOString(),
      title: values.title,
    };
    onAddPosition(newPosition);
    toast({
      title: 'Position Added',
      description: `The position "${values.title}" has been added.`,
    });
    form.reset();
  }

  return (
    <div>
      <DialogHeader>
        <DialogTitle>Manage Job Positions</DialogTitle>
        <DialogDescription>
          Add new job positions or view existing ones.
        </DialogDescription>
      </DialogHeader>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Existing Positions</h3>
            <Separator />
            <ScrollArea className="h-64">
                <div className="space-y-2 pr-4">
                    {positions.length > 0 ? (
                        positions.map(pos => (
                            <div key={pos.id} className="flex items-center justify-between p-2 rounded-md bg-muted/50 text-sm">
                                <span>{pos.title}</span>
                            </div>
                        ))
                    ) : (
                        <p className="text-muted-foreground text-sm">No job positions have been added yet.</p>
                    )}
                </div>
            </ScrollArea>
        </div>
        <div className="space-y-4">
             <h3 className="font-semibold text-lg">Add New Position</h3>
             <Separator />
             <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Position Title</FormLabel>
                        <FormControl>
                        <Input placeholder="e.g., Senior Product Manager" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <Button type="submit" className="w-full">Add Position</Button>
                </form>
            </Form>
        </div>
      </div>
    </div>
  );
}
