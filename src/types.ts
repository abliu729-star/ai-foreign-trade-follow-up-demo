export type InquiryStatus =
  | 'New Inquiry'
  | 'Quoted'
  | 'Sample Requested'
  | 'Negotiating'
  | 'Follow-up'
  | 'Potential Reorder';

export type Priority = 'High' | 'Medium' | 'Low';

export interface DashboardMetric {
  label: string;
  value: string;
  note: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Inquiry {
  id: number;
  customerName: string;
  country: string;
  inquirySource: string;
  productInterest: string;
  quantity: string;
  requirement: string;
  currentStatus: InquiryStatus;
  nextAction: string;
  deadline: string;
  priority: Priority;
}

export interface PromptItem {
  title: string;
  scenario: string;
  prompt: string;
}

export interface ResumeHighlight {
  title: string;
  description: string;
  english: string;
}

export interface FollowUpLogItem {
  id: number;
  time: string;
  customerName: string;
  message: string;
}

export type EmailScenario =
  | 'First Reply to Inquiry'
  | 'Quotation Follow-up'
  | 'Sample Confirmation'
  | 'Production Update'
  | 'Reorder Reminder';

export interface EmailFormInput {
  customerName: string;
  product: string;
  quantity: string;
  country: string;
  specialRequirement: string;
}

export interface EmailAssistantRequest {
  requestId: number;
  scenario: EmailScenario;
  input: EmailFormInput;
  sourceCustomerName: string;
}

export interface GeneratedEmail {
  subject: string;
  greeting: string;
  mainMessage: string;
  nextStep: string;
  closing: string;
  fullText: string;
}
