import type { DashboardMetric, Inquiry, InquiryStatus, ProductSpec, PromptItem, ResumeHighlight } from '../types';

export const dashboardMetrics: DashboardMetric[] = [
  { label: 'Total Inquiries', value: '12', note: '累计询盘' },
  { label: 'Quoted Customers', value: '8', note: '已报价客户' },
  { label: 'Sample Requests', value: '3', note: '样品需求' },
  { label: 'Potential Orders', value: '2', note: '潜在订单' },
  { label: 'Follow-up Completion Rate', value: '83%', note: '跟进完成率' },
  { label: 'Avg. Response Time', value: '2h', note: '平均响应时间' },
];

export const resumeHighlights: ResumeHighlight[] = [
  {
    title: '完整跟单流程模拟',
    description: '模拟从客户询盘、需求整理、报价跟进、样品确认到复购提醒的完整外贸跟单流程。',
    english: 'Simulated a complete follow-up workflow from inquiry to reorder.',
  },
  {
    title: 'AI 英文邮件辅助',
    description: '内置 AI Email Assistant，模拟生成询盘回复、报价跟进、样品确认、生产进度和复购提醒邮件。',
    english: 'Built AI-assisted templates for business email communication.',
  },
  {
    title: '客户状态与 Deadline 管理',
    description: '通过客户跟进表和 Pipeline 看板记录客户状态、优先级、下一步动作和截止时间。',
    english: 'Tracked customer status, priority, next action and deadline.',
  },
  {
    title: '结果导向跟进意识',
    description: '围绕响应速度、报价推进、样品沟通和潜在复购进行跟进，而不是只做简单记录。',
    english: 'Focused on response efficiency and inquiry-to-order conversion.',
  },
  {
    title: '可交互跟单闭环',
    description: '通过选择客户、生成英文邮件、复制邮件、标记跟进和更新状态，模拟真实外贸跟单中的执行闭环。',
    english: 'Built an interactive follow-up loop from customer selection to email generation and status update.',
  },
];

export const productBrief: ProductSpec[] = [
  { label: 'Product Name / 产品名称', value: 'Stainless Steel Insulated Water Bottle' },
  {
    label: 'Material / 材质',
    value: 'Food-grade 304 stainless steel inner wall, 201/304 outer shell, BPA-free PP lid, silicone sealing ring',
  },
  {
    label: 'Capacity / 容量',
    value: '500ml / 750ml / 1000ml optional, with standard slim and wide-mouth shapes',
  },
  { label: 'MOQ / 最小起订量', value: '1,000 pcs per color for custom logo; 500 pcs available for mixed-color trial order' },
  {
    label: 'Sample Lead Time / 样品周期',
    value: '5-7 days for stock sample; 10-12 days for custom logo sample after artwork approval',
  },
  {
    label: 'Mass Production Lead Time / 大货周期',
    value: '25-35 days after deposit, packaging confirmation and pre-production sample approval',
  },
  {
    label: 'FOB Price Range / FOB 价格区间',
    value: 'USD 3.20-5.80/pc based on capacity, lid type, logo method and packaging option',
  },
  {
    label: 'Custom Logo / 定制 Logo',
    value: 'Laser engraving, silk screen printing, heat transfer printing; AI/PDF artwork required before sampling',
  },
  {
    label: 'Target Market / 目标市场',
    value: 'Outdoor retail, corporate gifts, wellness programs, supermarket chains in EU and North America',
  },
  {
    label: 'Key Selling Points / 核心卖点',
    value: '12-24h temperature retention, leak-proof lid, powder coating finish, reusable eco-friendly design, gift box available',
  },
];

export const pipelineStages: InquiryStatus[] = [
  'New Inquiry',
  'Quoted',
  'Sample Requested',
  'Negotiating',
  'Follow-up',
  'Potential Reorder',
];

export const inquiries: Inquiry[] = [
  {
    id: 1,
    customerName: 'Aurora Gifts',
    country: 'Canada',
    inquirySource: 'Alibaba',
    productInterest: '750ml insulated bottle',
    quantity: '2,000 pcs',
    requirement: 'Custom logo, matte black finish, gift box packing',
    currentStatus: 'Quoted',
    nextAction: 'Send price validity reminder and carton size details',
    deadline: '2026-06-18',
    priority: 'High',
  },
  {
    id: 2,
    customerName: 'Blue Harbor Retail',
    country: 'United Kingdom',
    inquirySource: 'Website Form',
    productInterest: '500ml bottle',
    quantity: '1,200 pcs',
    requirement: 'Pantone color matching, retail barcode sticker',
    currentStatus: 'Sample Requested',
    nextAction: 'Confirm logo artwork and sample fee',
    deadline: '2026-06-17',
    priority: 'High',
  },
  {
    id: 3,
    customerName: 'NordPeak Supplies',
    country: 'Germany',
    inquirySource: 'LinkedIn',
    productInterest: '1000ml wide-mouth bottle',
    quantity: '3,000 pcs',
    requirement: 'LFGB test report, EU carton label, neutral packing',
    currentStatus: 'Negotiating',
    nextAction: 'Share certification documents and revised FOB price',
    deadline: '2026-06-20',
    priority: 'Medium',
  },
  {
    id: 4,
    customerName: 'SunTrail Outdoor',
    country: 'Australia',
    inquirySource: 'Referral',
    productInterest: '750ml sports bottle',
    quantity: '800 pcs',
    requirement: 'Trial order with mixed colors and simple logo',
    currentStatus: 'Follow-up',
    nextAction: 'Offer mixed-color solution and timeline',
    deadline: '2026-06-16',
    priority: 'Medium',
  },
  {
    id: 5,
    customerName: 'Maple Leaf Promo',
    country: 'Canada',
    inquirySource: 'Trade Fair',
    productInterest: '500ml promotional bottle',
    quantity: '5,000 pcs',
    requirement: 'Rush delivery before seasonal event',
    currentStatus: 'Quoted',
    nextAction: 'Check production slot with supplier',
    deadline: '2026-06-15',
    priority: 'High',
  },
  {
    id: 6,
    customerName: 'Vista Homeware',
    country: 'United Arab Emirates',
    inquirySource: 'Email Campaign',
    productInterest: '1000ml bottle',
    quantity: '1,500 pcs',
    requirement: 'Arabic logo, individual color box, Jebel Ali port',
    currentStatus: 'New Inquiry',
    nextAction: 'Clarify artwork file and delivery port',
    deadline: '2026-06-19',
    priority: 'Medium',
  },
  {
    id: 7,
    customerName: 'Pacific Wellness Co.',
    country: 'Singapore',
    inquirySource: 'Past Order',
    productInterest: '750ml reorder',
    quantity: '2,500 pcs',
    requirement: 'Same logo, updated gift box design, repeat carton marks',
    currentStatus: 'Potential Reorder',
    nextAction: 'Send reorder PI draft and updated packing photo',
    deadline: '2026-06-21',
    priority: 'High',
  },
  {
    id: 8,
    customerName: 'Andes Sports Hub',
    country: 'Chile',
    inquirySource: 'Alibaba',
    productInterest: '500ml and 750ml mixed models',
    quantity: '1,800 pcs',
    requirement: 'Bilingual packaging and EAN barcode',
    currentStatus: 'Sample Requested',
    nextAction: 'Arrange sample photos before dispatch',
    deadline: '2026-06-22',
    priority: 'Low',
  },
];

export const promptLibrary: PromptItem[] = [
  {
    title: '英文邮件润色｜English Email Polishing',
    scenario: '使用场景：英文邮件润色',
    prompt:
      'Please polish the following foreign trade email to make it professional, concise and customer-friendly. Keep the meaning unchanged and use a warm business tone: [paste email].',
  },
  {
    title: '客户需求总结｜Customer Requirement Summary',
    scenario: '使用场景：客户需求总结',
    prompt:
      'Summarize this customer inquiry into a structured table with product, quantity, target price, customization, delivery deadline, unclear points and next action: [paste inquiry].',
  },
  {
    title: '产品卖点提炼｜Product Selling Points',
    scenario: '使用场景：产品卖点提炼',
    prompt:
      'Based on the product specifications below, write 5 practical selling points for B2B foreign trade customers. Focus on quality, customization, lead time and market fit: [paste product specs].',
  },
  {
    title: '报价跟进话术｜Quotation Follow-up Message',
    scenario: '使用场景：报价跟进话术',
    prompt:
      'Write a polite quotation follow-up email for a customer who has not replied for 5 days. Mention the quoted product, quantity, price validity and ask if any adjustment is needed: [paste details].',
  },
  {
    title: '客户异议处理｜Customer Objection Handling',
    scenario: '使用场景：客户异议处理',
    prompt:
      'Help me reply to a customer objection about high price. Explain the value clearly, offer reasonable options, and keep the tone professional without pushing too hard: [paste objection and product details].',
  },
  {
    title: '复购提醒邮件｜Reorder Reminder Email',
    scenario: '使用场景：复购提醒邮件',
    prompt:
      'Write a reorder reminder email for a previous customer. Mention their last order, possible stock planning, updated lead time and invite them to confirm a new purchase plan: [paste order history].',
  },
];
