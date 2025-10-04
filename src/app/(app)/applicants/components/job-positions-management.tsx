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
import { Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const formSchema = z.object({
  title: z.string().min(2, {
    message: 'Position title must be at least 2 characters.',
  }),
});

type JobPositionsManagementProps = {
  positions: JobPosition[];
  onAddPosition: (position: JobPosition) => void;
  onDeletePosition: (positionId: string) => void;
};

export function JobPositionsManagement({ positions, onAddPosition, onDeletePosition }: JobPositionsManagementProps) {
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
                            <div key={pos.id} className="flex items-center justify-between p-2 rounded-md bg-muted/50 text-sm group">
                                <span>{pos.title}</span>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                      <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Trash2 className="h-4 w-4" />
                                      </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete the
                                        <span className="font-semibold"> "{pos.title}" </span> 
                                        position.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction
                                        onClick={() => onDeletePosition(pos.id)}
                                        className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                                      >
                                        Delete
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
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
