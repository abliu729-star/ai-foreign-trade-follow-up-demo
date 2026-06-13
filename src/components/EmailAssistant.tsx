import { useEffect, useMemo, useState } from 'react';
import type { EmailAssistantRequest, EmailFormInput, EmailScenario, GeneratedEmail } from '../types';
import { emailScenarios, generateEmailTemplate } from '../utils/emailTemplates';

interface EmailAssistantProps {
  followUpRequest?: EmailAssistantRequest;
}

const initialInput: EmailFormInput = {
  customerName: 'Aurora Gifts',
  product: '750ml stainless steel insulated water bottle',
  quantity: '2,000 pcs',
  country: 'Canada',
  specialRequirement: 'matte black finish with custom logo and gift box packing',
};

async function copyTextWithFallback(text: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fall back to the legacy copy method below when clipboard permission is blocked.
    }
  }

  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.setAttribute('readonly', 'true');
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.select();
  const copied = document.execCommand('copy');
  document.body.removeChild(textArea);

  if (!copied) {
    throw new Error('Copy command failed');
  }
}

function EmailAssistant({ followUpRequest }: EmailAssistantProps) {
  const [scenario, setScenario] = useState<EmailScenario>('First Reply to Inquiry');
  const [formInput, setFormInput] = useState<EmailFormInput>(initialInput);
  const [generatedEmail, setGeneratedEmail] = useState<GeneratedEmail | null>(null);
  const [copyStatus, setCopyStatus] = useState('Copy');
  const [sourceCustomerName, setSourceCustomerName] = useState('');

  useEffect(() => {
    if (!followUpRequest) {
      return;
    }

    setScenario(followUpRequest.scenario);
    setFormInput(followUpRequest.input);
    setGeneratedEmail(generateEmailTemplate(followUpRequest.scenario, followUpRequest.input));
    setCopyStatus('Copy');
    setSourceCustomerName(followUpRequest.sourceCustomerName);
  }, [followUpRequest]);

  const previewEmail = useMemo(
    () => generatedEmail ?? generateEmailTemplate(scenario, formInput),
    [formInput, generatedEmail, scenario],
  );

  const updateField = (field: keyof EmailFormInput, value: string) => {
    setFormInput((current) => ({ ...current, [field]: value }));
    setGeneratedEmail(null);
    setCopyStatus('Copy');
  };

  const handleGenerate = () => {
    setGeneratedEmail(generateEmailTemplate(scenario, formInput));
    setCopyStatus('Copy');
  };

  const handleCopy = async () => {
    try {
      await copyTextWithFallback(previewEmail.fullText);
      setCopyStatus('Copied');
      window.setTimeout(() => setCopyStatus('Copy'), 1800);
    } catch {
      setCopyStatus('Copy failed');
      window.setTimeout(() => setCopyStatus('Copy'), 1800);
    }
  };

  return (
    <section className="section container" id="email-assistant">
      <div className="section-heading">
        <p className="eyebrow">AI Tool Simulation</p>
        <h2>AI 英文邮件助手｜AI Email Assistant</h2>
      </div>
      <p className="section-description">
        外贸跟单需要频繁处理英文邮件。本模块模拟使用 AI 工具辅助生成英文商务邮件，包括首次回复、报价跟进、样品确认、生产进度更新和复购提醒，展示英文沟通与
        AI 提效能力。
      </p>

      {sourceCustomerName ? (
        <div className="assistant-context-banner">
          已从客户 <strong>{sourceCustomerName}</strong> 的跟进记录自动填入信息，并匹配邮件场景：{scenario}
        </div>
      ) : null}

      <div className="email-layout">
        <div className="email-form">
          <label>
            Email Scenario 邮件场景
            <select
              value={scenario}
              onChange={(event) => {
                setScenario(event.target.value as EmailScenario);
                setGeneratedEmail(null);
                setCopyStatus('Copy');
              }}
            >
              {emailScenarios.map((item) => (
                <option value={item} key={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <div className="form-grid">
            <label>
              Customer Name 客户名称
              <input
                value={formInput.customerName}
                onChange={(event) => updateField('customerName', event.target.value)}
              />
            </label>
            <label>
              Product 产品
              <input value={formInput.product} onChange={(event) => updateField('product', event.target.value)} />
            </label>
            <label>
              Quantity 数量
              <input value={formInput.quantity} onChange={(event) => updateField('quantity', event.target.value)} />
            </label>
            <label>
              Country 国家
              <input value={formInput.country} onChange={(event) => updateField('country', event.target.value)} />
            </label>
            <label className="full-field">
              Special Requirement 特殊需求
              <textarea
                value={formInput.specialRequirement}
                onChange={(event) => updateField('specialRequirement', event.target.value)}
                rows={4}
              />
            </label>
          </div>

          <button className="primary-button" type="button" onClick={handleGenerate}>
            Generate Email
          </button>
        </div>

        <article className="email-output">
          <div className="email-output-header">
            <h3>Generated Email</h3>
            <button className="secondary-button" type="button" onClick={handleCopy}>
              {copyStatus}
            </button>
          </div>
          <dl className="email-parts">
            <div>
              <dt>Subject</dt>
              <dd>{previewEmail.subject}</dd>
            </div>
            <div>
              <dt>Greeting</dt>
              <dd>{previewEmail.greeting}</dd>
            </div>
            <div>
              <dt>Main Message</dt>
              <dd>{previewEmail.mainMessage}</dd>
            </div>
            <div>
              <dt>Next Step</dt>
              <dd>{previewEmail.nextStep}</dd>
            </div>
            <div>
              <dt>Closing</dt>
              <dd className="pre-line">{previewEmail.closing}</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
}

export default EmailAssistant;
