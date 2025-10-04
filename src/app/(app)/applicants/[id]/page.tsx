'use client';

import * as React from 'react';
import { useParams, notFound, useRouter } from 'next/navigation';
import { useApplicants } from '../components/applicants-provider';
import { EmailHistory } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Send, FileText, User, Briefcase, Mail, Phone, StickyNote, Wand2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { DataTable } from '@/components/data-table';
import { columns as historyColumns } from '@/app/(app)/history/components/columns';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockEmailHistory } from '@/lib/data';
import { PredictStatusDialog } from '../components/predict-status-dialog';
import { PredictApplicantStatusOutput } from '@/ai/flows/predict-applicant-status';
import { Skeleton } from '@/components/ui/skeleton';
import { predictApplicantStatus } from '@/ai/flows/predict-applicant-status';


const approvalTemplate = {
  subject: "Congratulations on Your Job Offer for {{jobTitle}}, {{name}}!",
  body: "Dear {{name}},\n\nWe are thrilled to offer you the position of {{jobTitle}} at {{companyName}}. Your skills and experience stood out to our team, and we believe you will be a valuable asset.\n\nWe were very impressed during the interview process and are excited about the prospect of you joining our team.\n\nFurther details about your offer will be sent in a separate email. We look forward to welcoming you aboard!\n\nBest regards,\nThe Hiring Team at {{companyName}}",
};

const rejectionTemplate = {
  subject: "Update on Your Application for {{jobTitle}}, {{name}}",
  body: "Dear {{name}},\n\nThank you for your interest in the {{jobTitle}} position at {{companyName}} and for taking the time to interview with our team.\n\nAfter careful consideration, we have decided to move forward with other candidates whose qualifications more closely match the current needs of the role.\n\nThis was a difficult decision, as we met with many talented individuals. We appreciate you sharing your experience with us and wish you the best in your job search.\n\nSincerely,\nThe Hiring Team at {{companyName}}",
};

const interviewTemplate = {
  subject: "Invitation to Interview for {{jobTitle}}, {{name}} at {{companyName}}",
  body: "Dear {{name}},\n\nThank you for your application for the {{jobTitle}} position at {{companyName}}. We were impressed with your background and would like to invite you for an interview to discuss your qualifications further.\n\nHere are the details for the interview:\nDate: {{interviewDate}}\nTime: {{interviewTime}}\nLocation: {{interviewLocation}}\n\nPlease let us know if this time works for you. We look forward to speaking with you.\n\nBest regards,\nThe Hiring Team at {{companyName}}",
};

// For now, we'll assume a logged in user from a specific company
const loggedInCompany = "TechCorp";

export default function ApplicantDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { applicants } = useApplicants();
  const id = params.id as string;
  
  const [isMessageModalOpen, setMessageModalOpen] = React.useState(false);
  const [subject, setSubject] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [activeTab, setActiveTab] = React.useState<MessageTemplate>('approval');
  
  const [interviewDate, setInterviewDate] = React.useState('');
  const [interviewTime, setInterviewTime] = React.useState('');
  const [interviewLocation, setInterviewLocation] = React.useState('');
  
  const [prediction, setPrediction] = React.useState<PredictApplicantStatusOutput | null>(null);
  const [isPredicting, setIsPredicting] = React.useState(false);

  const applicant = applicants.find((a) => a.id === id);

  type MessageTemplate = 'approval' | 'rejection' | 'interview';
  const handleTabChange = (tab: MessageTemplate) => {
    setActiveTab(tab);
    if (!applicant) return;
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
    setSubject(template.subject.replace('{{jobTitle}}', applicant.jobTitle).replace('{{name}}', applicant.fullName).replace('{{companyName}}', loggedInCompany));
    
    let body = template.body.replace(/{{name}}/g, applicant.fullName).replace(/{{jobTitle}}/g, applicant.jobTitle).replace(/{{companyName}}/g, loggedInCompany);

    if (tab === 'interview') {
        body = body.replace('{{interviewDate}}', interviewDate || '[Date]')
                   .replace('{{interviewTime}}', interviewTime || '[Time]')
                   .replace('{{interviewLocation}}', interviewLocation || '[Location]');
    }
    setMessage(body);
  };
  
  React.useEffect(() => {
    if (applicant) {
        handleTabChange('approval');
    }
  }, [applicant]);

  React.useEffect(() => {
    if(activeTab === 'interview') {
        handleTabChange('interview');
    }
  }, [interviewDate, interviewTime, interviewLocation]);


  if (!applicant) {
    notFound();
  }
  
  const handlePredict = async () => {
    setIsPredicting(true);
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
      toast({
        title: 'Prediction Complete',
        description: 'The AI has finished analyzing the applicant.',
      });
    } catch (error) {
      console.error('Prediction failed:', error);
      toast({
        variant: 'destructive',
        title: 'Prediction Failed',
        description: 'Could not get a prediction from the AI model.',
      });
    } finally {
      setIsPredicting(false);
    }
  };

  const applicantHistory = mockEmailHistory.filter(
    (h) => h.subject.includes(applicant.fullName)
  );

  const getStatusClass = (status: Applicant['status']) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400 border-green-500/20';
      case 'Pending':
        return 'bg-yellow-500/20 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400 border-yellow-500/20';
      case 'Rejected':
        return 'bg-red-500/20 text-red-700 dark:bg-red-500/10 dark:text-red-400 border-red-500/20';
      case 'Interviewing':
        return 'bg-blue-500/20 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400 border-blue-500/20';
    }
  };

  const handleSend = () => {
    toast({
      title: 'Message Sent (Mock)',
      description: `Your message has been "sent" to ${applicant.fullName}.`,
    });
    setMessageModalOpen(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold font-headline">{applicant.fullName}</h1>
          <p className="text-muted-foreground">
            Details for applicant ID: {applicant.id}
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Applicant Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                        <User className="h-5 w-5 text-muted-foreground" />
                        <span>{applicant.fullName}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-muted-foreground" />
                        <a href={`mailto:${applicant.email}`} className="text-primary hover:underline">{applicant.email}</a>
                    </div>
                    <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-muted-foreground" />
                        <span>{applicant.phone}</span>
                    </div>
                     <Separator />
                    <div className="flex items-center gap-3">
                        <Briefcase className="h-5 w-5 text-muted-foreground" />
                        <span>Applying for <strong>{applicant.jobTitle}</strong></span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Badge className={getStatusClass(applicant.status)} variant="outline">{applicant.status}</Badge>
                    </div>
                    {applicant.notes && (
                      <>
                        <Separator />
                        <div className="flex items-start gap-3">
                            <StickyNote className="h-5 w-5 text-muted-foreground mt-1" />
                            <p className="text-sm text-muted-foreground italic">{applicant.notes}</p>
                        </div>
                      </>
                    )}
                    <Separator />
                    <div className="flex w-full gap-2">
                      <Dialog open={isMessageModalOpen} onOpenChange={setMessageModalOpen}>
                        <DialogTrigger asChild>
                           <Button className="w-full">
                                <Send className="mr-2 h-4 w-4" />
                                Send Message
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-3xl">
                            <DialogHeader>
                                <DialogTitle>Send Message to {applicant.fullName}</DialogTitle>
                                <DialogDescription>
                                    Compose and send a direct message. Select a template or write a custom one.
                                </DialogDescription>
                            </DialogHeader>
                            <Tabs defaultValue="approval" className="w-full" onValueChange={(value) => handleTabChange(value as MessageTemplate)}>
                                <TabsList className="grid w-full grid-cols-3">
                                    <TabsTrigger value="approval">Approval Template</TabsTrigger>
                                    <TabsTrigger value="rejection">Rejection Template</TabsTrigger>
                                    <TabsTrigger value="interview">Interview Template</TabsTrigger>
                                </TabsList>
                                <TabsContent value="approval" />
                                <TabsContent value="rejection" />
                                <TabsContent value="interview" />

                                <div className="mt-4 space-y-4">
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
                                                <Input id="interviewLocation" placeholder="e.g., Google Meet link or Address" value={interviewLocation} onChange={e => setInterviewLocation(e.target.value)} />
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
                                        Send Message to {applicant.fullName}
                                    </Button>
                                </div>
                            </Tabs>
                        </DialogContent>
                      </Dialog>

                      {applicant.cvUrl && (
                        <Button asChild variant="outline" className="w-full">
                           <a href={applicant.cvUrl} target="_blank" rel="noopener noreferrer">
                               <FileText className="mr-2 h-4 w-4" />
                               View CV
                           </a>
                       </Button>
                      )}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Email History</CardTitle>
                    <CardDescription>
                        A log of all emails sent to {applicant.fullName}.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <DataTable
                        columns={historyColumns}
                        data={applicantHistory}
                    />
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>AI Prediction</CardTitle>
                <CardDescription>
                  Use AI to predict the applicant's status based on their profile.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {isPredicting && (
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                )}
                {prediction && !isPredicting && (
                  <div>
                    <h3 className="font-semibold text-lg mb-2">
                      Predicted Status:{" "}
                      <span
                        className={
                          prediction.predictedStatus === "Approved"
                            ? "text-green-500"
                            : prediction.predictedStatus === "Rejected"
                            ? "text-red-500"
                            : "text-yellow-500"
                        }
                      >
                        {prediction.predictedStatus}
                      </span>
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {prediction.reason}
                    </p>
                  </div>
                )}
                {!prediction && !isPredicting && (
                    <p className="text-sm text-muted-foreground">Click the button to get an AI prediction.</p>
                )}
              </CardContent>
                <CardContent>
                 <Button onClick={handlePredict} disabled={isPredicting} className="w-full">
                    <Wand2 className="mr-2 h-4 w-4" />
                    {isPredicting ? 'Analyzing...' : prediction ? 'Re-run Prediction' : 'Predict Status'}
                </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

    