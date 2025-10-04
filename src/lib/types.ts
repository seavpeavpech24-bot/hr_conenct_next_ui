export type Applicant = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  jobTitle: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  notes: string;
  cvUrl?: string;
  cvText?: string;
};

export type HRAccount = {
  id:string;
  email: string;
  appPassword?: string;
  companyName: string;
};

export type EmailHistory = {
  id: string;
  date: string;
  hrAccount: string;
  type: 'Approval' | 'Rejection' | 'Interview';
  subject: string;
  recipientsCount: number;
};

export type JobPosition = {
  id: string;
  title: string;
};
