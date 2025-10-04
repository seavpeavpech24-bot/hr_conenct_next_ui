'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { EmailHistory } from '@/lib/types';
import { format } from 'date-fns';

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
            <strong className="w-28">Date:</strong>
            <span>{formattedDate}</span>
          </div>
          <div className="flex">
            <strong className="w-28">From:</strong>
            <span>{historyItem.hrAccount}</span>
          </div>
          <div className="flex">
            <strong className="w-28">Type:</strong>
            <span>{historyItem.type}</span>
          </div>
          <div className="flex">
            <strong className="w-28">Subject:</strong>
            <span>{historyItem.subject}</span>
          </div>
          <div className="flex">
            <strong className="w-28">Recipients:</strong>
            <span>{historyItem.recipientsCount}</span>
          </div>
           <div className="space-y-2">
            <strong>Message Body:</strong>
            <div className="p-4 border rounded-lg bg-muted/50 h-64 overflow-y-auto whitespace-pre-wrap">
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
