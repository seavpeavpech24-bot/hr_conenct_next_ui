
export type ApplicantStatus = 'Pending' | 'Approved' | 'Rejected' | 'Interviewing';

export type Applicant = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  jobTitle: string;
  status: ApplicantStatus;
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
  hrAccountName: string;
  companyName: string;
  type: 'Approval' | 'Rejection' | 'Interview';
  subject: string;
  recipients: { id: string; name: string }[];
  recipientsCount: number;
  jobTitle: string;
};

export type JobPosition = {
  id: string;
  title: string;
};
