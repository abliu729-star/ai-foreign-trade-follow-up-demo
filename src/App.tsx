import { useMemo, useState } from 'react';
import AboutSection from './components/AboutSection';
import Dashboard from './components/Dashboard';
import EmailAssistant from './components/EmailAssistant';
import FollowUpLog from './components/FollowUpLog';
import Hero from './components/Hero';
import InquiryTable from './components/InquiryTable';
import PipelineBoard from './components/PipelineBoard';
import ProductBrief from './components/ProductBrief';
import PromptLibrary from './components/PromptLibrary';
import ResumeHighlights from './components/ResumeHighlights';
import WorkNotes from './components/WorkNotes';
import { inquiries as mockInquiries } from './data/mockData';
import type { EmailAssistantRequest, FollowUpLogItem, Inquiry } from './types';
import { getFollowUpLogMessage, getScenarioForStatus } from './utils/emailTemplates';

const FOLLOWED_NEXT_ACTION = 'Wait for customer response and follow up again before deadline.';

function formatLogTime(date: Date) {
  const pad = (value: number) => String(value).padStart(2, '0');

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(
    date.getMinutes(),
  )}`;
}

function createEmailRequest(inquiry: Inquiry): EmailAssistantRequest {
  const scenario = getScenarioForStatus(inquiry.currentStatus);

  return {
    requestId: Date.now(),
    scenario,
    sourceCustomerName: inquiry.customerName,
    input: {
      customerName: inquiry.customerName,
      product: inquiry.productInterest,
      quantity: inquiry.quantity,
      country: inquiry.country,
      specialRequirement: inquiry.requirement,
    },
  };
}

function App() {
  const [inquiries, setInquiries] = useState<Inquiry[]>(mockInquiries);
  const [selectedInquiryId, setSelectedInquiryId] = useState<number | null>(mockInquiries[0]?.id ?? null);
  const [completionRate, setCompletionRate] = useState(83);
  const [emailRequest, setEmailRequest] = useState<EmailAssistantRequest | undefined>();
  const [followUpLogs, setFollowUpLogs] = useState<FollowUpLogItem[]>([]);
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const selectedInquiry = useMemo(
    () => inquiries.find((inquiry) => inquiry.id === selectedInquiryId) ?? inquiries[0],
    [inquiries, selectedInquiryId],
  );

  const showFeedback = (message: string) => {
    setFeedbackMessage(message);
    window.setTimeout(() => setFeedbackMessage(''), 2400);
  };

  const handleGenerateFollowUpEmail = (inquiry: Inquiry) => {
    setSelectedInquiryId(inquiry.id);
    setEmailRequest(createEmailRequest(inquiry));

    window.setTimeout(() => {
      document.getElementById('email-assistant')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleMarkFollowed = (inquiryId: number) => {
    const currentInquiry = inquiries.find((inquiry) => inquiry.id === inquiryId);

    if (!currentInquiry) {
      return;
    }

    const scenario = getScenarioForStatus(currentInquiry.currentStatus);

    setInquiries((current) =>
      current.map((inquiry) =>
        inquiry.id === inquiryId
          ? {
              ...inquiry,
              currentStatus: 'Follow-up',
              nextAction: FOLLOWED_NEXT_ACTION,
            }
          : inquiry,
      ),
    );

    setCompletionRate((current) => Math.min(99, current + 5));
    setFollowUpLogs((current) => [
      {
        id: Date.now(),
        time: formatLogTime(new Date()),
        customerName: currentInquiry.customerName,
        message: getFollowUpLogMessage(scenario),
      },
      ...current,
    ]);
    showFeedback('Follow-up recorded successfully. / 跟进记录已更新。');
  };

  return (
    <div className="app">
      <Hero />
      <main>
        <AboutSection />
        <Dashboard completionRate={completionRate} />
        <ResumeHighlights />
        <ProductBrief />
        <InquiryTable
          inquiries={inquiries}
          selectedInquiry={selectedInquiry}
          feedbackMessage={feedbackMessage}
          onGenerateFollowUpEmail={handleGenerateFollowUpEmail}
          onMarkFollowed={handleMarkFollowed}
          onSelectInquiry={setSelectedInquiryId}
          selectedInquiryId={selectedInquiryId}
        />
        <PipelineBoard inquiries={inquiries} />
        <EmailAssistant followUpRequest={emailRequest} />
        <FollowUpLog logs={followUpLogs} />
        <PromptLibrary />
        <WorkNotes />
      </main>
      <footer className="footer">
        <span>本 Demo 所有客户与订单数据均为虚构。</span>
        <span>Built for foreign trade follow-up job application.</span>
      </footer>
    </div>
  );
}

export default App;
