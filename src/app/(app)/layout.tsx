'use client';

import * as React from 'react';
import { Header } from '@/components/layout/header';
import { AppSidebar } from '@/components/layout/sidebar';
import {
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar';
import { ApplicantsProvider } from '@/app/(app)/applicants/components/applicants-provider';

function Layout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset className="flex flex-col">
            <Header />
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                {children}
            </main>
            <footer className="p-4 text-center text-xs text-muted-foreground">
                DEVELOPED BY SEAVPEAV PECH
            </footer>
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
