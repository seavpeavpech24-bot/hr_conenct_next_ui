
import type { Applicant, HRAccount, EmailHistory, JobPosition } from './types';

export const mockApplicants: Applicant[] = [
  {
    id: '1',
    fullName: 'Alice Johnson',
    email: 'alice.j@example.com',
    phone: '123-456-7890',
    jobTitle: 'Frontend Developer',
    status: 'Approved',
    notes: 'Strong portfolio, great interview.',
    cvUrl: 'https://example.com/cv/alice_johnson.pdf',
    cvText: 'Experienced Frontend Developer with 5 years in React and Next.js. Skilled in Tailwind CSS and TypeScript.'
  },
  {
    id: '2',
    fullName: 'Bob Williams',
    email: 'bob.w@example.com',
    phone: '234-567-8901',
    jobTitle: 'Backend Developer',
    status: 'Pending',
    notes: 'Needs second interview.',
    cvUrl: 'https://example.com/cv/bob_williams.pdf',
    cvText: 'Backend engineer specializing in Node.js, Python, and cloud infrastructure on AWS and GCP.'
  },
  {
    id: '3',
    fullName: 'Charlie Brown',
    email: 'charlie.b@example.com',
    phone: '345-678-9012',
    jobTitle: 'UI/UX Designer',
    status: 'Rejected',
    notes: 'Portfolio not aligned with our style.',
    cvUrl: 'https://example.com/cv/charlie_brown.pdf',
    cvText: 'Creative UI/UX designer with a passion for user-centered design principles and a strong background in Figma and Adobe XD.'
  },
    {
    id: '4',
    fullName: 'Diana Prince',
    email: 'diana.p@example.com',
    phone: '456-789-0123',
    jobTitle: 'Project Manager',
    status: 'Pending',
    notes: 'Good experience, checking references.',
    cvUrl: 'https://example.com/cv/diana_prince.pdf',
    cvText: 'Certified Project Manager (PMP) with over 8 years of experience leading cross-functional teams to deliver complex projects on time and within budget.'
  },
  {
    id: '5',
    fullName: 'Ethan Hunt',
    email: 'ethan.h@example.com',
    phone: '567-890-1234',
    jobTitle: 'DevOps Engineer',
    status: 'Approved',
    notes: 'Excellent technical skills in CI/CD and Kubernetes.',
    cvUrl: 'https://example.com/cv/ethan_hunt.pdf',
    cvText: 'DevOps professional with expertise in containerization using Docker, orchestration with Kubernetes, and building robust CI/CD pipelines with Jenkins and GitLab CI.'
  }
];

export const mockHRAccounts: HRAccount[] = [
  {
    id: 'hr1',
    email: 'hr.primary@techcorp.com',
    companyName: 'TechCorp',
    appPassword: 'supersecretpassword',
  },
  {
    id: 'hr2',
    email: 'recruitment@innovatech.com',
    companyName: 'Innovatech',
  },
];

export const mockEmailHistory: EmailHistory[] = [
  {
    id: 'hist1',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    hrAccount: 'hr.primary@techcorp.com',
    hrAccountName: 'John HR',
    companyName: 'TechCorp',
    type: 'Rejection',
    subject: 'Update on your application for UI/UX Designer, Charlie Brown',
    recipients: [{ id: '3', name: 'Charlie Brown' }],
    recipientsCount: 1,
    jobTitle: 'UI/UX Designer',
  },
  {
    id: 'hist2',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    hrAccount: 'recruitment@innovatech.com',
    hrAccountName: 'Jane Recruiter',
    companyName: 'Innovatech',
    type: 'Approval',
    subject: 'Congratulations on Your Job Offer for Frontend Developer, Alice Johnson!',
    recipients: [{ id: '1', name: 'Alice Johnson' }],
    recipientsCount: 1,
    jobTitle: 'Frontend Developer',
  },
  {
    id: 'hist3',
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    hrAccount: 'hr.primary@techcorp.com',
    hrAccountName: 'John HR',
    companyName: 'TechCorp',
    type: 'Interview',
    subject: 'Invitation to Interview for Backend Developer, Bob Williams at TechCorp',
    recipients: [{ id: '2', name: 'Bob Williams' }],
    recipientsCount: 1,
    jobTitle: 'Backend Developer',
  },
  {
    id: 'hist4',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    hrAccount: 'recruitment@innovatech.com',
    hrAccountName: 'Jane Recruiter',
    companyName: 'Innovatech',
    type: 'Approval',
    subject: 'Congratulations on Your Job Offer for DevOps Engineer, Ethan Hunt!',
    recipients: [{ id: '5', name: 'Ethan Hunt' }],
    recipientsCount: 1,
    jobTitle: 'DevOps Engineer',
  },
];

export const mockJobPositions: JobPosition[] = [
    { id: '1', title: 'Frontend Developer' },
    { id: '2', title: 'Backend Developer' },
    { id: '3', title: 'UI/UX Designer' },
    { id: '4', title: 'Project Manager' },
    { id: '5', title: 'DevOps Engineer' },
    { id: '6', title: 'Product Manager' },
];
