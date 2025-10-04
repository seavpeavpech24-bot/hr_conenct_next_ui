'use client';

import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/data-table';
import { columns } from './components/columns';
import { mockHRAccounts } from '@/lib/data';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { AddAccountForm } from './components/add-account-form';
import type { HRAccount } from '@/lib/types';

export default function HRAccountsPage() {
  const [accounts, setAccounts] = useState<HRAccount[]>(mockHRAccounts);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddAccount = (newAccount: HRAccount) => {
    setAccounts((prev) => [newAccount, ...prev]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">HR Accounts</h1>
          <p className="text-muted-foreground">
            Manage Gmail accounts used for sending emails.
          </p>
        </div>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add HR Account
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New HR Account</DialogTitle>
              <DialogDescription>
                Provide Gmail and App Password to enable email sending.
              </DialogDescription>
            </DialogHeader>
            <AddAccountForm onSuccess={handleAddAccount} setOpen={setIsModalOpen} />
          </DialogContent>
        </Dialog>
      </div>

      <DataTable
        columns={columns}
        data={accounts}
        filterColumnId="email"
        filterPlaceholder="Filter by email..."
      />
    </div>
  );
}
