'use client';

import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Applicant } from '@/lib/types';
import { predictApplicantStatus, PredictApplicantStatusOutput } from '@/ai/flows/predict-applicant-status';
import { Wand2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export function PredictStatusDialog({ applicant }: { applicant: Applicant }) {
  const [open, setOpen] = useState(false);
  const [prediction, setPrediction] = useState<PredictApplicantStatusOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = async () => {
    setIsLoading(true);
    setPrediction(null);
    try {
      const result = await predictApplicantStatus({
        fullName: applicant.fullName,
        email: applicant.email,
        phone: applicant.phone,
        jobTitle: applicant.jobTitle,
        notes: applicant.notes,
        cvText: applicant.cvText || 'CV not provided.',
      });
      setPrediction(result);
    } catch (error) {
      console.error('Prediction failed:', error);
      toast({
        variant: 'destructive',
        title: 'Prediction Failed',
        description: 'Could not get a prediction from the AI model.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpen = () => {
    setOpen(true);
    handlePredict();
  };

  return (
    <>
      <Button variant="ghost" size="sm" onClick={handleOpen} className="w-full justify-start p-2 h-auto text-left">
        <Wand2 className="mr-2 h-4 w-4" />
        Predict Status
      </Button>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>AI Status Prediction for {applicant.fullName}</AlertDialogTitle>
            <AlertDialogDescription>
              The AI is analyzing the applicant's profile to predict their potential status.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="my-4 space-y-4">
            {isLoading && (
              <div className="space-y-2">
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-10 w-full" />
              </div>
            )}
            {prediction && (
              <div>
                <h3 className="font-semibold text-lg mb-2">
                  Predicted Status: {' '}
                  <span className={
                      prediction.predictedStatus === 'Approved' ? 'text-green-500' :
                      prediction.predictedStatus === 'Rejected' ? 'text-red-500' :
                      'text-yellow-500'
                  }>
                    {prediction.predictedStatus}
                  </span>
                </h3>
                <p className="text-sm text-muted-foreground">{prediction.reason}</p>
              </div>
            )}
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Close</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
