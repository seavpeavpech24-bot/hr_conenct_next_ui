import { Header } from '@/components/layout/header';
import { AppSidebar } from '@/components/layout/sidebar';
import {
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar';
import { useApplicants } from './applicants/page';


function Layout({ children }: { children: React.ReactNode }) {
    const { applicants } = useApplicants(); // Example of using the context
    
    return (
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset className="flex flex-col">
            <Header />
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                {children}
            </main>
          </SidebarInset>
        </SidebarProvider>
    )
}


export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ApplicantsProvider>
        <Layout>{children}</Layout>
    </ApplicantsProvider>
  );
}

// Dummy provider to wrap layout
function ApplicantsProvider({ children }: { children: React.ReactNode }) {
  const [applicants, setApplicants] = React.useState(mockApplicants);

  const updateApplicantStatus = (applicantIds: string[], status: ApplicantStatus) => {
    setApplicants(prev => 
        prev.map(app => 
            applicantIds.includes(app.id) ? { ...app, status } : app
        )
    );
  };
  
  const value = { applicants, setApplicants, updateApplicantStatus };

  // This is a simplified mock. In a real app, you'd fetch and manage this data globally.
  const ApplicantsContext = React.createContext<any>(value);
  const mockApplicants = require('@/lib/data').mockApplicants;
  const React = require('react');
  const { ApplicantStatus } = require('@/lib/types');


  return (
    <ApplicantsContext.Provider value={value}>{children}</ApplicantsContext.Provider>
  );
}
