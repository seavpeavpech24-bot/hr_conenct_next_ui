'use client';

import { useState } from 'react';
import { DataTable } from '@/components/data-table';
import { columns } from './components/columns';
import { mockEmailHistory } from '@/lib/data';
import { EmailHistory } from '@/lib/types';
import { HistoryDetailsModal } from './components/history-details-modal';

export default function HistoryPage() {
  const [selectedHistory, setSelectedHistory] = useState<EmailHistory | null>(null);

  const handleRowClick = (row: EmailHistory) => {
    setSelectedHistory(row);
  };

  const handleCloseModal = () => {
    setSelectedHistory(null);
  };


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Email History</h1>
        <p className="text-muted-foreground">
          Browse the log of all emails sent to applicants.
        </p>
      </div>

      <DataTable
        columns={columns}
        data={mockEmailHistory}
        filterColumnId="subject"
        filterPlaceholder="Filter by subject..."
        onRowClick={handleRowClick}
      />

      {selectedHistory && (
        <HistoryDetailsModal
            historyItem={selectedHistory}
            isOpen={!!selectedHistory}
            onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
