
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { HelpCircle, UserPlus, Send, Settings, KeyRound, LifeBuoy, Mail, MessageSquare } from 'lucide-react';
import Link from 'next/link';

const faqItems = [
  {
    question: 'How do I add a new applicant?',
    answer:
      'Navigate to the "Applicants" page and click the "Add Applicant" button. A form will appear where you can enter the candidate\'s details, upload their CV, and set their initial status.',
  },
  {
    question: 'Can I send emails to multiple applicants at once?',
    answer:
      'Yes! On the "Messages" page, you can select multiple applicants from the "To" field. The message template will be customized for each recipient automatically.',
  },
  {
    question: 'What happens when I change an applicant\'s status via the Messages page?',
    answer:
      'When you send an approval, rejection, or interview email, the applicant\'s status is automatically updated to "Approved", "Rejected", or "Interviewing" respectively. You can see this change on the main Applicants table.',
  },
    {
    question: 'Is my App Password stored securely?',
    answer:
      'Yes, your App Password is required to send emails but should be handled with care. When you update it, we ask for your system password to ensure you are the authorized user making the change. The password is then securely stored.',
  },
];

export default function SupportPage() {
  const emailSubject = "Support Request from HR Connect";
  const emailBody = "Hello, I'm using HR Connect and have a question.\n\nPlease describe your inquiry below:\n\n";
  const mailtoLink = `mailto:seavpeavpech24@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Support Center</h1>
        <p className="text-muted-foreground">
          Your guide to getting the most out of HR Connect.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus />
                Getting Started: Your First Steps
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Welcome to HR Connect! This guide will walk you through the essential features to get you up and running in no time.
              </p>
              <ol className="list-decimal list-inside space-y-2">
                <li>
                  <strong>Set up your HR Account:</strong> Go to{' '}
                  <Link href="/settings/hr-accounts" className="text-primary hover:underline font-medium">Settings &rarr; HR Account</Link>{' '}
                  to add your company name and generate a Gmail App Password. This is crucial for sending emails.
                </li>
                <li>
                  <strong>Add Job Positions:</strong> On the{' '}
                   <Link href="/applicants" className="text-primary hover:underline font-medium">Applicants</Link>{' '}
                  page, click "Job Positions" to define the roles you're hiring for.
                </li>
                <li>
                  <strong>Add your first applicant:</strong> Click "Add Applicant" on the Applicants page to start building your candidate pipeline.
                </li>
                <li>
                  <strong>Send your first message:</strong> Use the "Messages" page or the "Send Message" button on an applicant's detail page to communicate with candidates.
                </li>
              </ol>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <KeyRound />
                    How to Generate a Gmail App Password
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Alert>
                    <HelpCircle className="h-4 w-4" />
                    <AlertTitle>Why do I need an App Password?</AlertTitle>
                    <AlertDescription>
                        An App Password is a 16-digit code that gives an app or device permission to access your Google Account. It's more secure than using your main password because it can only be used by the app it was created for.
                    </AlertDescription>
                </Alert>
                <p className="text-muted-foreground">Follow these steps to create one:</p>
                 <ol className="list-decimal list-inside space-y-3">
                    <li>
                        Go to your Google Account by clicking{' '}
                        <a href="https://myaccount.google.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">here</a>.
                    </li>
                    <li>
                        Select <strong>Security</strong> from the left navigation panel.
                    </li>
                    <li>
                        Under "How you sign in to Google," select <strong>2-Step Verification</strong>. You may need to sign in again. If you don't have it enabled, you must enable it first.
                    </li>
                     <li>
                        Once 2-Step Verification is on, go back to the Security page. Search for <strong>"App passwords"</strong> using the search bar at the top of the page, or find it under the "How you sign in to Google" section.
                    </li>
                    <li>
                        Click <strong>Select app</strong> and choose "Other (Custom name)".
                    </li>
                     <li>
                        Enter a name you'll remember, like "HR Connect App", and click <strong>CREATE</strong>.
                    </li>
                     <li>
                        The App Password is the 16-character code in the yellow bar. Copy this code without the spaces.
                    </li>
                     <li>
                        Paste this code into the "New App Password" field in your{' '}
                        <Link href="/settings/hr-accounts" className="text-primary hover:underline font-medium">HR Account Settings</Link> and save.
                    </li>
                </ol>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>YouTube Tutorials</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="aspect-video">
                <iframe
                  className="w-full h-full rounded-lg"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
                 <p className="text-center text-sm mt-2 text-muted-foreground">App Introduction</p>
              </div>
              <div className="aspect-video">
                <iframe
                  className="w-full h-full rounded-lg"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
                <p className="text-center text-sm mt-2 text-muted-foreground">Advanced Messaging</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>{item.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LifeBuoy />
                Need Extra Help?
              </CardTitle>
              <CardDescription>
                Contact the developer for personalized support.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertTitle>Support Fee</AlertTitle>
                <AlertDescription>
                  For personalized support or to report a bug, please note that a fee of <strong>$5</strong> will be charged for this service.
                </AlertDescription>
              </Alert>
               <div className="space-y-2 text-sm">
                <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <a href={mailtoLink} className="text-primary hover:underline">
                      seavpeavpech24@gmail.com
                    </a>
                </div>
                <div className="flex items-center gap-3">
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    <a href="https://wa.me/85516700896" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        Message on WhatsApp
                    </a>
                </div>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
