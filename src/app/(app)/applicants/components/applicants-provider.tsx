'use client';

import { createContext, useContext, useState } from 'react';
import { Applicant, ApplicantStatus } from '@/lib/types';
import { mockApplicants } from '@/lib/data';

type ApplicantsContextType = {
  applicants: Applicant[];
  setApplicants: React.Dispatch<React.SetStateAction<Applicant[]>>;
  updateApplicantStatus: (applicantIds: string[], status: ApplicantStatus) => void;
};

const ApplicantsContext = createContext<ApplicantsContextType | null>(null);

export const useApplicants = () => {
  const context = useContext(ApplicantsContext);
  if (!context) {
    throw new Error('useApplicants must be used within an ApplicantsProvider');
  }
  return context;
};

export function ApplicantsProvider({ children }: { children: React.ReactNode }) {
  const [applicants, setApplicants] = useState<Applicant[]>(mockApplicants);

  const updateApplicantStatus = (applicantIds: string[], status: ApplicantStatus) => {
    setApplicants(prev => 
        prev.map(app => 
            applicantIds.includes(app.id) ? { ...app, status } : app
        )
    );
  };

  const value = { applicants, setApplicants, updateApplicantStatus };

  return (
    <ApplicantsContext.Provider value={value}>
      {children}
    </ApplicantsContext.Provider>
  );
}
