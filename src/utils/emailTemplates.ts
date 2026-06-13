import type { EmailFormInput, EmailScenario, GeneratedEmail, InquiryStatus } from '../types';

export const emailScenarios: EmailScenario[] = [
  'First Reply to Inquiry',
  'Quotation Follow-up',
  'Sample Confirmation',
  'Production Update',
  'Reorder Reminder',
];

const valueOrFallback = (value: string, fallback: string) => value.trim() || fallback;

const composeEmail = (
  subject: string,
  greeting: string,
  mainMessage: string,
  nextStep: string,
  closing: string,
): GeneratedEmail => ({
  subject,
  greeting,
  mainMessage,
  nextStep,
  closing,
  fullText: `Subject: ${subject}\n\n${greeting}\n\n${mainMessage}\n\n${nextStep}\n\n${closing}`,
});

export function generateEmailTemplate(scenario: EmailScenario, input: EmailFormInput): GeneratedEmail {
  const customerName = valueOrFallback(input.customerName, 'there');
  const product = valueOrFallback(input.product, 'our insulated water bottle');
  const quantity = valueOrFallback(input.quantity, 'your requested quantity');
  const country = valueOrFallback(input.country, 'your market');
  const specialRequirement = valueOrFallback(input.specialRequirement, 'your customization requirements');

  switch (scenario) {
    case 'First Reply to Inquiry':
      return composeEmail(
        `Thank you for your inquiry about ${product}`,
        `Dear ${customerName},`,
        `Thank you for your interest in ${product}. We are glad to support your project for ${country}. Based on your current request for ${quantity}, we can provide product details, logo options, packaging suggestions and an estimated lead time for your review.`,
        `To prepare a more accurate quotation, could you please confirm the preferred capacity, logo method, target delivery date and any special requirement such as ${specialRequirement}?`,
        'Best regards,\nForeign Trade Follow-up Team',
      );

    case 'Quotation Follow-up':
      return composeEmail(
        `Follow-up on quotation for ${product}`,
        `Dear ${customerName},`,
        `I hope you are doing well. I am writing to follow up on our quotation for ${quantity} of ${product}. The offer was prepared based on your market needs in ${country} and the requirement of ${specialRequirement}.`,
        'Please let me know if the price, packaging or delivery time needs any adjustment. I will be happy to check with our supplier and provide an updated option for your decision.',
        'Best regards,\nForeign Trade Follow-up Team',
      );

    case 'Sample Confirmation':
      return composeEmail(
        `Sample confirmation for ${product}`,
        `Dear ${customerName},`,
        `Thank you for confirming your sample interest in ${product}. For the sample requested for ${country}, we will follow the quantity reference of ${quantity} and pay special attention to ${specialRequirement}.`,
        'Please send the final logo artwork in AI or PDF format and confirm the courier account or delivery address, so we can arrange the sample schedule and share photos before dispatch.',
        'Best regards,\nForeign Trade Follow-up Team',
      );

    case 'Production Update':
      return composeEmail(
        `Production update for ${product}`,
        `Dear ${customerName},`,
        `This is a brief update on your order of ${quantity} of ${product}. Production is moving forward according to the approved details for ${country}, including the requirement of ${specialRequirement}.`,
        'We will continue to monitor the schedule and share the next update before packing inspection. If you have any changes to shipping marks or documents, please let us know as early as possible.',
        'Best regards,\nForeign Trade Follow-up Team',
      );

    case 'Reorder Reminder':
      return composeEmail(
        `Reorder planning for ${product}`,
        `Dear ${customerName},`,
        `I hope everything is going well. We are checking your possible reorder plan for ${product}, especially if your stock for ${country} needs replenishment soon. For a new order around ${quantity}, we can review the latest lead time and packing details for you.`,
        `If you plan to keep the same design or update ${specialRequirement}, please share your expected order time. We can prepare a revised quotation and production schedule in advance.`,
        'Best regards,\nForeign Trade Follow-up Team',
      );

    default:
      return composeEmail(
        `Follow-up for ${product}`,
        `Dear ${customerName},`,
        `Thank you for your interest in ${product}.`,
        'Please let us know your next plan, and we will support you with the required information.',
        'Best regards,\nForeign Trade Follow-up Team',
      );
  }
}

export function getScenarioForStatus(status: InquiryStatus): EmailScenario {
  const scenarioMap: Record<InquiryStatus, EmailScenario> = {
    'New Inquiry': 'First Reply to Inquiry',
    Quoted: 'Quotation Follow-up',
    'Sample Requested': 'Sample Confirmation',
    Negotiating: 'Quotation Follow-up',
    'Follow-up': 'Quotation Follow-up',
    'Potential Reorder': 'Reorder Reminder',
  };

  return scenarioMap[status];
}

export function getFollowUpLogMessage(scenario: EmailScenario): string {
  const messageMap: Record<EmailScenario, string> = {
    'First Reply to Inquiry': 'Generated first reply email and updated next action.',
    'Quotation Follow-up': 'Generated quotation follow-up email and updated next action.',
    'Sample Confirmation': 'Generated sample confirmation email and updated next action.',
    'Production Update': 'Generated production update email and updated next action.',
    'Reorder Reminder': 'Generated reorder reminder email and updated next action.',
  };

  return messageMap[scenario];
}
