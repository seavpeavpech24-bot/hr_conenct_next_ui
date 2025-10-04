'use client';

import { useState, useMemo } from 'react';
import { DataTable } from '@/components/data-table';
import { columns } from './components/columns';
import { mockEmailHistory, mockJobPositions } from '@/lib/data';
import { EmailHistory } from '@/lib/types';
import { HistoryDetailsModal } from './components/history-details-modal';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

export default function HistoryPage() {
  const [selectedHistory, setSelectedHistory] = useState<EmailHistory | null>(null);
  const [subjectFilter, setSubjectFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [jobFilter, setJobFilter] = useState('all');

  const handleRowClick = (row: EmailHistory) => {
    setSelectedHistory(row);
  };

  const handleCloseModal = () => {
    setSelectedHistory(null);
  };

  const filteredHistory = useMemo(() => {
    return mockEmailHistory.filter(item => {
      const subjectMatch = item.subject.toLowerCase().includes(subjectFilter.toLowerCase());
      const statusMatch = statusFilter === 'all' || item.type === statusFilter;
      const jobMatch = jobFilter === 'all' || item.jobTitle === jobFilter;
      return subjectMatch && statusMatch && jobMatch;
    });
  }, [subjectFilter, statusFilter, jobFilter]);
  
  const clearFilters = () => {
    setSubjectFilter('');
    setStatusFilter('all');
    setJobFilter('all');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Email History</h1>
        <p className="text-muted-foreground">
          Browse the log of all emails sent to applicants.
        </p>
      </div>

       <div className="flex items-center gap-4 py-4">
          <Input
            placeholder="Filter by subject..."
            value={subjectFilter}
            onChange={(event) => setSubjectFilter(event.target.value)}
            className="max-w-sm"
          />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Approval">Approval</SelectItem>
                  <SelectItem value="Rejection">Rejection</SelectItem>
                  <SelectItem value="Interview">Interview</SelectItem>
              </SelectContent>
          </Select>
  
          <Select value={jobFilter} onValueChange={setJobFilter}>
              <SelectTrigger className="w-[240px]">
                  <SelectValue placeholder="Filter by job position" />
              </SelectTrigger>
              <SelectContent>
                  <SelectItem value="all">All Jobs</SelectItem>
                  {mockJobPositions.map(pos => (
                      <SelectItem key={pos.id} value={pos.title}>{pos.title}</SelectItem>
                  ))}
              </SelectContent>
          </Select>
          
          <Button variant="ghost" onClick={clearFilters}>
              <X className="mr-2 h-4 w-4" />
              Clear Filters
          </Button>
        </div>


      <DataTable
        columns={columns}
        data={filteredHistory}
        onRowClick={handleRowClick}
      />

      {selectedHistory && (
        <HistoryDetailsModal
            historyItem={selectedHistory}
            isOpen={!!selectedHistory}
            onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
