'use client';

import { ColumnDef } from '@tanstack/react-table';
import { EmailHistory } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export const columns: ColumnDef<EmailHistory>[] = [
  {
    accessorKey: 'date',
    header: 'Date',
    cell: ({ row }) => {
      return <span>{format(new Date(row.getValue('date')), 'PPp')}</span>;
    },
  },
  {
    accessorKey: 'hrAccount',
    header: 'HR Account',
  },
  {
    accessorKey: 'type',
    header: 'Type',
    cell: ({ row }) => {
        const type = row.getValue('type') as EmailHistory['type'];
        const isApproval = type === 'Approval';
        return <Badge variant={isApproval ? 'default' : 'destructive'} className={isApproval ? 'bg-green-500/80' : 'bg-red-500/80'}>{type}</Badge>
    }
  },
  {
    accessorKey: 'subject',
    header: 'Subject',
  },
  {
    accessorKey: 'recipientsCount',
    header: 'Recipients',
    cell: ({ row }) => {
        return <div className="text-center">{row.getValue('recipientsCount')}</div>
    }
  },
];
