
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { EmailHistory } from '@/lib/types';
import { format } from 'date-fns';
import { User, Building } from 'lucide-react';

type HistoryDetailsModalProps = {
  historyItem: EmailHistory;
  isOpen: boolean;
  onClose: () => void;
};

export function HistoryDetailsModal({ historyItem, isOpen, onClose }: HistoryDetailsModalProps) {
  
  const formattedDate = format(new Date(historyItem.date), 'MMMM dd, yyyy, hh:mm a');

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Email Details</DialogTitle>
          <DialogDescription>
            Details for the email sent on {formattedDate}.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4 text-sm">
          <div className="flex">
            <strong className="w-28 shrink-0">Date:</strong>
            <span>{formattedDate}</span>
          </div>
          <div className="flex">
            <strong className="w-28 shrink-0">From:</strong>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>{historyItem.hrAccountName}</span>
              </div>
               <div className="flex items-center gap-2 text-muted-foreground">
                <Building className="h-4 w-4" />
                <span>{historyItem.companyName}</span>
              </div>
              <span className="text-xs text-muted-foreground">{historyItem.hrAccount}</span>
            </div>
          </div>
          <div className="flex">
            <strong className="w-28 shrink-0">Type:</strong>
            <span>{historyItem.type}</span>
          </div>
          <div className="flex">
            <strong className="w-28 shrink-0">Subject:</strong>
            <span className="flex-1">{historyItem.subject}</span>
          </div>
          
          <Separator />

           <div className="space-y-2">
            <strong>Recipients ({historyItem.recipientsCount}):</strong>
            <ScrollArea className="h-24">
                <div className="space-y-1 pr-4">
                    {historyItem.recipients.map(recipient => (
                        <div key={recipient.id} className="p-2 border rounded-md bg-muted/50 text-xs">
                           <p className="font-medium">{recipient.name}</p>
                        </div>
                    ))}
                </div>
            </ScrollArea>
          </div>

           <div className="space-y-2">
            <strong>Message Body:</strong>
            <div className="p-4 border rounded-lg bg-muted/50 h-48 overflow-y-auto whitespace-pre-wrap">
                <p>
                    (Mock message body would be displayed here for the "{historyItem.subject}" email.)
                </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
