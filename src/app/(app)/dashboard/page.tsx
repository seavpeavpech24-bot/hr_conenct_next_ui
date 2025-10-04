'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Users, UserCheck, UserX, PlusCircle, Send } from 'lucide-react';
import { mockApplicants } from '@/lib/data';
import type { Applicant } from '@/lib/types';
import { useMemo } from 'react';

function StatCard({ title, value, icon: Icon }: { title: string, value: number, icon: React.ElementType }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const stats = useMemo(() => {
    const total = mockApplicants.length;
    const approved = mockApplicants.filter(a => a.status === 'Approved').length;
    const rejected = mockApplicants.filter(a => a.status === 'Rejected').length;
    return { total, approved, rejected };
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's a summary of your HR activities.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Total Applicants" value={stats.total} icon={Users} />
        <StatCard title="Approved" value={stats.approved} icon={UserCheck} />
        <StatCard title="Rejected" value={stats.rejected} icon={UserX} />
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold font-headline">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Button asChild size="lg">
            <Link href="/applicants">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Applicant
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/messages">
              <Send className="mr-2 h-4 w-4" />
              Send Messages
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
