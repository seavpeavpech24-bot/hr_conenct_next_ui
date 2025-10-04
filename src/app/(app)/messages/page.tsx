'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useApplicants } from '../applicants/components/applicants-provider';
import { MultiSelect, type MultiSelectItem } from './components/multi-select';
import { Send } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { ApplicantStatus } from '@/lib/types';

const approvalTemplate = {
  subject: "Congratulations on Your Job Offer!",
  body: "Dear {{name}},\n\nWe are thrilled to offer you the position of {{jobTitle}} at {{companyName}}. Your skills and experience stood out to our team, and we believe you will be a valuable asset.\n\nWe were very impressed during the interview process and are excited about the prospect of you joining our team.\n\nFurther details about your offer will be sent in a separate email. We look forward to welcoming you aboard!\n\nBest regards,\nThe Hiring Team at {{companyName}}",
};

const rejectionTemplate = {
  subject: "Update on Your Application for {{jobTitle}}",
  body: "Dear {{name}},\n\nThank you for your interest in the {{jobTitle}} position at {{companyName}} and for taking the time to interview with our team.\n\nAfter careful consideration, we have decided to move forward with other candidates whose qualifications more closely match the current needs of the role.\n\nThis was a difficult decision, as we met with many talented individuals. We appreciate you sharing your experience with us and wish you the best in your job search.\n\nSincerely,\nThe Hiring Team at {{companyName}}",
};

const interviewTemplate = {
  subject: "Invitation to Interview for {{jobTitle}}",
  body: "Dear {{name}},\n\nThank you for your application for the {{jobTitle}} position at {{companyName}}. We were impressed with your background and would like to invite you for an interview to discuss your qualifications further.\n\nHere are the details for the interview:\nDate: {{interviewDate}}\nTime: {{interviewTime}}\nLocation: {{interviewLocation}}\n\nPlease let us know if this time works for you. We look forward to speaking with you.\n\nBest regards,\nThe Hiring Team at {{companyName}}",
};

// For now, we'll assume a logged in user from a specific company
const loggedInCompany = "TechCorp";

type MessageTab = 'approval' | 'rejection' | 'interview';

export default function MessagesPage() {
  const { applicants, updateApplicantStatus } = useApplicants();
  const [subject, setSubject] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [selectedApplicants, setSelectedApplicants] = React.useState<string[]>([]);
  const [activeTab, setActiveTab] = React.useState<MessageTab>('approval');

  const [interviewDate, setInterviewDate] = React.useState('');
  const [interviewTime, setInterviewTime] = React.useState('');
  const [interviewLocation, setInterviewLocation] = React.useState('');

  const applicantOptions: MultiSelectItem[] = applicants.map(a => ({
    value: a.id,
    label: `${a.fullName} - ${a.jobTitle} - ${a.status}`,
  }));

  const handleTabChange = (tab: MessageTab) => {
    setActiveTab(tab);
    let template;
    switch (tab) {
        case 'approval':
            template = approvalTemplate;
            break;
        case 'rejection':
            template = rejectionTemplate;
            break;
        case 'interview':
            template = interviewTemplate;
            break;
    }
    setSubject(template.subject);
    
    let body = template.body.replace(/{{companyName}}/g, loggedInCompany);
    if (tab === 'interview') {
        body = body.replace('{{interviewDate}}', interviewDate || '[Date]')
                   .replace('{{interviewTime}}', interviewTime || '[Time]')
                   .replace('{{interviewLocation}}', interviewLocation || '[Location]');
    }
    setMessage(body);
  };
  
  React.useEffect(() => {
    handleTabChange('approval');
  }, []);

  React.useEffect(() => {
    // Update preview if interview details change
    if (activeTab === 'interview') {
      handleTabChange('interview');
    }
  }, [interviewDate, interviewTime, interviewLocation, selectedApplicants]);
  
  const getPreview = () => {
    if (selectedApplicants.length === 0) return message.replace(/{{companyName}}/g, loggedInCompany);
    const applicant = applicants.find(a => a.id === selectedApplicants[0]);
    if (!applicant) return message.replace(/{{companyName}}/g, loggedInCompany);

    let previewBody = message
      .replace(/{{name}}/g, applicant.fullName)
      .replace(/{{jobTitle}}/g, applicant.jobTitle)
      .replace(/{{companyName}}/g, loggedInCompany);
    
    if (activeTab === 'interview') {
        previewBody = previewBody
            .replace('{{interviewDate}}', interviewDate || '[Date]')
            .replace('{{interviewTime}}', interviewTime || '[Time]')
            .replace('{{interviewLocation}}', interviewLocation || '[Location]');
    }
      
    return previewBody;
  };
  
  const handleSend = () => {
    if (selectedApplicants.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No Recipients',
        description: 'Please select at least one applicant to send the message to.',
      });
      return;
    }

    let newStatus: ApplicantStatus | undefined;
    switch (activeTab) {
      case 'approval':
        newStatus = 'Approved';
        break;
      case 'rejection':
        newStatus = 'Rejected';
        break;
      case 'interview':
        newStatus = 'Interviewing';
        break;
    }

    if (newStatus) {
      updateApplicantStatus(selectedApplicants, newStatus);
    }
    
    toast({
      title: 'Messages Sent (Mock)',
      description: `Your message has been "sent" to ${selectedApplicants.length} applicant(s) and their status has been updated.`,
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Messages</h1>
        <p className="text-muted-foreground">
          Compose and send emails to applicants.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Tabs defaultValue="approval" className="w-full" onValueChange={(value) => handleTabChange(value as MessageTab)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="approval">Approval</TabsTrigger>
            <TabsTrigger value="rejection">Rejection</TabsTrigger>
            <TabsTrigger value="interview">Interview</TabsTrigger>
          </TabsList>
          <TabsContent value="approval" />
          <TabsContent value="rejection" />
          <TabsContent value="interview" />

          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Compose Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="space-y-2">
                <Label htmlFor="applicants">To (Applicants)</Label>
                <MultiSelect
                  options={applicantOptions}
                  selected={selectedApplicants}
                  onChange={setSelectedApplicants}
                  placeholder="Select applicants..."
                />
              </div>
              {activeTab === 'interview' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="interviewDate">Interview Date</Label>
                        <Input id="interviewDate" type="date" value={interviewDate} onChange={e => setInterviewDate(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="interviewTime">Interview Time</Label>
                        <Input id="interviewTime" type="time" value={interviewTime} onChange={e => setInterviewTime(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="interviewLocation">Location / URL</Label>
                        <Input id="interviewLocation" placeholder="e.g., Google Meet link" value={interviewLocation} onChange={e => setInterviewLocation(e.target.value)} />
                    </div>
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" value={subject} onChange={e => setSubject(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" value={message} onChange={e => setMessage(e.target.value)} rows={12} className="min-h-[250px]" />
              </div>
              <Button className="w-full" onClick={handleSend}>
                <Send className="mr-2 h-4 w-4" />
                Send Messages
              </Button>
            </CardContent>
          </Card>
        </Tabs>

        <Card>
          <CardHeader>
            <CardTitle>Live Preview</CardTitle>
            <CardDescription>
              This is how the email will look for the first selected applicant.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="p-4 border rounded-lg bg-muted/20 space-y-4">
              <div className="space-y-1">
                 <p className="text-sm font-semibold">{subject.replace(/{{jobTitle}}/g, selectedApplicants.length > 0 ? (applicants.find(a => a.id === selectedApplicants[0])?.jobTitle || 'the Position') : 'the Position')}</p>
                 <p className="text-sm text-muted-foreground">To: {selectedApplicants.length > 0 ? (applicants.find(a => a.id === selectedApplicants[0])?.email || '') : ''}</p>
              </div>
              <div className="border-t pt-4">
                <p className="whitespace-pre-wrap text-sm">{getPreview()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
