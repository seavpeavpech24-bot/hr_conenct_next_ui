'use client';

import { DataTable } from '@/components/data-table';
import { columns } from './components/columns';
import { mockEmailHistory } from '@/lib/data';

export default function HistoryPage() {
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
      />
    </div>
  );
}
