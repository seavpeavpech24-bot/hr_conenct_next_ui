'use client';

import { ColumnDef } from '@tanstack/react-table';
import { Applicant } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { ApplicantActions } from './applicant-actions';

export const getColumns = (
    onEdit: (applicant: Applicant) => void,
    onDelete: (applicantId: string) => void,
): ColumnDef<Applicant>[] => [
  {
    accessorKey: 'fullName',
    header: 'Name',
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    accessorKey: 'jobTitle',
    header: 'Job Title',
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as Applicant['status'];
      
      const getStatusClass = () => {
        switch (status) {
          case 'Approved':
            return 'bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400 border-green-500/20';
          case 'Pending':
            return 'bg-yellow-500/20 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400 border-yellow-500/20';
          case 'Rejected':
            return 'bg-red-500/20 text-red-700 dark:bg-red-500/10 dark:text-red-400 border-red-500/20';
          case 'Interviewing':
            return 'bg-blue-500/20 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400 border-blue-500/20';
          default:
            return 'bg-gray-500/20 text-gray-700 dark:bg-gray-500/10 dark:text-gray-400 border-gray-500/20'
        }
      }

      return <Badge variant="outline" className={getStatusClass()}>{status}</Badge>;
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const applicant = row.original;
      return <ApplicantActions 
        applicant={applicant} 
        onEdit={onEdit}
        onDelete={onDelete}
        />;
    },
  },
];
