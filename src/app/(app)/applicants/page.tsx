'use client';

import { useState } from 'react';
import { Briefcase, PlusCircle, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/data-table';
import { getColumns } from './components/columns';
import { mockApplicants, mockJobPositions } from '@/lib/data';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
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
import { AddApplicantForm } from './components/add-applicant-form';
import type { Applicant, JobPosition } from '@/lib/types';
import { JobPositionsManagement } from './components/job-positions-management';
import { toast } from '@/hooks/use-toast';

export default function ApplicantsPage() {
  const [applicants, setApplicants] = useState<Applicant[]>(mockApplicants);
  const [jobPositions, setJobPositions] = useState<JobPosition[]>(mockJobPositions);
  const [isAddApplicantModalOpen, setAddApplicantModalOpen] = useState(false);
  const [isEditApplicantModalOpen, setEditApplicantModalOpen] = useState(false);
  const [isJobPositionsModalOpen, setJobPositionsModalOpen] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);
  const [applicantToDelete, setApplicantToDelete] = useState<string | null>(null);

  const handleAddApplicant = (newApplicant: Applicant) => {
    setApplicants((prev) => [newApplicant, ...prev]);
  };

  const handleUpdateApplicant = (updatedApplicant: Applicant) => {
    setApplicants((prev) =>
      prev.map((app) =>
        app.id === updatedApplicant.id ? updatedApplicant : app
      )
    );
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

  const openEditModal = (applicant: Applicant) => {
    setSelectedApplicant(applicant);
    setEditApplicantModalOpen(true);
  };

  const confirmDeleteApplicant = (applicantId: string) => {
    setApplicantToDelete(applicantId);
  }

  const handleDeleteApplicant = () => {
    if (applicantToDelete) {
      setApplicants(prev => prev.filter(app => app.id !== applicantToDelete));
      toast({
        title: 'Applicant Deleted',
        description: 'The applicant has been removed.',
      });
      setApplicantToDelete(null);
    }
  }

  const columns = getColumns(openEditModal, confirmDeleteApplicant);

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

           {selectedApplicant && (
             <Dialog open={isEditApplicantModalOpen} onOpenChange={setEditApplicantModalOpen}>
              <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Edit Applicant</DialogTitle>
                  <DialogDescription>
                    Update the details for {selectedApplicant.fullName}.
                  </DialogDescription>
                </DialogHeader>
                <AddApplicantForm 
                  applicantToEdit={selectedApplicant}
                  onSuccess={handleUpdateApplicant} 
                  setOpen={setEditApplicantModalOpen}
                  jobPositions={jobPositions}
                />
              </DialogContent>
            </Dialog>
           )}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={applicants}
        filterColumnId="fullName"
        filterPlaceholder="Filter by name..."
      />

       <AlertDialog open={!!applicantToDelete} onOpenChange={(open) => !open && setApplicantToDelete(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the applicant.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setApplicantToDelete(null)}>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteApplicant}
                className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
    </div>
  );
}
