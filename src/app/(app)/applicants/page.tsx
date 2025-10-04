'use client';

import { useState } from 'react';
import { Briefcase, PlusCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/data-table';
import { columns } from './components/columns';
import { mockApplicants, mockJobPositions } from '@/lib/data';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { AddApplicantForm } from './components/add-applicant-form';
import type { Applicant, JobPosition } from '@/lib/types';
import { JobPositionsManagement } from './components/job-positions-management';
import { toast } from '@/hooks/use-toast';

export default function ApplicantsPage() {
  const [applicants, setApplicants] = useState<Applicant[]>(mockApplicants);
  const [jobPositions, setJobPositions] = useState<JobPosition[]>(mockJobPositions);
  const [isAddApplicantModalOpen, setAddApplicantModalOpen] = useState(false);
  const [isJobPositionsModalOpen, setJobPositionsModalOpen] = useState(false);

  const handleAddApplicant = (newApplicant: Applicant) => {
    setApplicants((prev) => [newApplicant, ...prev]);
  };
  
  const handleAddJobPosition = (newPosition: JobPosition) => {
    setJobPositions((prev) => [...prev, newPosition]);
  };
  
  const handleDeleteJobPosition = (positionId: string) => {
    setJobPositions((prev) => prev.filter(p => p.id !== positionId));
    toast({
      title: 'Position Deleted',
      description: 'The job position has been removed.',
    });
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
        <div className="flex gap-2">
          <Dialog open={isJobPositionsModalOpen} onOpenChange={setJobPositionsModalOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Briefcase className="mr-2 h-4 w-4" />
                Job Positions
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-3xl">
               <JobPositionsManagement 
                positions={jobPositions}
                onAddPosition={handleAddJobPosition}
                onDeletePosition={handleDeleteJobPosition}
               />
            </DialogContent>
          </Dialog>

          <Dialog open={isAddApplicantModalOpen} onOpenChange={setAddApplicantModalOpen}>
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
              <AddApplicantForm 
                onSuccess={handleAddApplicant} 
                setOpen={setAddApplicantModalOpen}
                jobPositions={jobPositions}
              />
            </DialogContent>
          </Dialog>
        </div>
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
