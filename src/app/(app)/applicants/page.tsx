'use client';

import { useState } from 'react';
import { PlusCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/data-table';
import { columns } from './components/columns';
import { mockApplicants } from '@/lib/data';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { AddApplicantForm } from './components/add-applicant-form';
import type { Applicant } from '@/lib/types';

export default function ApplicantsPage() {
  const [applicants, setApplicants] = useState<Applicant[]>(mockApplicants);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddApplicant = (newApplicant: Applicant) => {
    setApplicants((prev) => [newApplicant, ...prev]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Applicants</h1>
          <p className="text-muted-foreground">
            Manage your candidates and their application process.
          </p>
        </div>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Applicant
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Applicant</DialogTitle>
              <DialogDescription>
                Fill in the details below to add a new candidate to your pipeline.
              </DialogDescription>
            </DialogHeader>
            <AddApplicantForm onSuccess={handleAddApplicant} setOpen={setIsModalOpen} />
          </DialogContent>
        </Dialog>
      </div>

      <DataTable
        columns={columns}
        data={applicants}
        filterColumnId="fullName"
        filterPlaceholder="Filter by name..."
      />
    </div>
  );
}
