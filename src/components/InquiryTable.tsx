import type { Inquiry, InquiryStatus, Priority } from '../types';

interface InquiryTableProps {
  inquiries: Inquiry[];
  selectedInquiry?: Inquiry;
  selectedInquiryId: number | null;
  feedbackMessage: string;
  onSelectInquiry: (inquiryId: number) => void;
  onGenerateFollowUpEmail: (inquiry: Inquiry) => void;
  onMarkFollowed: (inquiryId: number) => void;
}

const statusClassMap: Record<InquiryStatus, string> = {
  'New Inquiry': 'status-new',
  Quoted: 'status-quoted',
  'Sample Requested': 'status-sample',
  Negotiating: 'status-negotiating',
  'Follow-up': 'status-follow',
  'Potential Reorder': 'status-reorder',
};

const statusDisplayMap: Record<InquiryStatus, string> = {
  'New Inquiry': 'New Inquiry 新询盘',
  Quoted: 'Quoted 已报价',
  'Sample Requested': 'Sample Requested 样品沟通',
  Negotiating: 'Negotiating 洽谈中',
  'Follow-up': 'Follow-up 待跟进',
  'Potential Reorder': 'Potential Reorder 潜在复购',
};

const priorityClassMap: Record<Priority, string> = {
  High: 'priority-high',
  Medium: 'priority-medium',
  Low: 'priority-low',
};

const priorityDisplayMap: Record<Priority, string> = {
  High: 'High 高',
  Medium: 'Medium 中',
  Low: 'Low 低',
};

const tableHeaders = [
  'Customer Name 客户',
  'Country 国家',
  'Inquiry Source 来源',
  'Product Interest 意向产品',
  'Quantity 数量',
  'Requirement 需求',
  'Current Status 当前状态',
  'Next Action 下一步',
  'Deadline 截止时间',
  'Priority 优先级',
  'Action 操作',
];

function InquiryTable({
  inquiries,
  selectedInquiry,
  selectedInquiryId,
  feedbackMessage,
  onSelectInquiry,
  onGenerateFollowUpEmail,
  onMarkFollowed,
}: InquiryTableProps) {
  return (
    <section className="section container" id="inquiry-tracking">
      <div className="section-heading">
        <p className="eyebrow">Customer Follow-up Records</p>
        <h2>客户询盘跟进表｜Inquiry Tracking Table</h2>
      </div>
      <p className="section-description">
        该表用于模拟外贸跟单中的客户信息记录。现在可以选择客户、查看需求、生成英文跟进邮件，并把跟进动作记录回页面状态，形成一个轻量的跟单闭环。
      </p>

      <div className="inquiry-workspace">
        <div className="table-shell wide-table">
          <table className="data-table">
            <thead>
              <tr>
                {tableHeaders.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {inquiries.map((inquiry) => (
                <tr className={inquiry.id === selectedInquiryId ? 'selected-row' : undefined} key={inquiry.id}>
                  <td>{inquiry.customerName}</td>
                  <td>{inquiry.country}</td>
                  <td>{inquiry.inquirySource}</td>
                  <td>{inquiry.productInterest}</td>
                  <td>{inquiry.quantity}</td>
                  <td>{inquiry.requirement}</td>
                  <td>
                    <span className={`status-pill ${statusClassMap[inquiry.currentStatus]}`}>
                      {statusDisplayMap[inquiry.currentStatus]}
                    </span>
                  </td>
                  <td>{inquiry.nextAction}</td>
                  <td>{inquiry.deadline}</td>
                  <td>
                    <span className={`priority-pill ${priorityClassMap[inquiry.priority]}`}>
                      {priorityDisplayMap[inquiry.priority]}
                    </span>
                  </td>
                  <td>
                    <button className="table-action-button" type="button" onClick={() => onSelectInquiry(inquiry.id)}>
                      View & Follow-up / 查看并跟进
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="customer-detail-panel">
          <div className="detail-header">
            <span>Selected Customer</span>
            <h3>客户详情｜Follow-up Detail</h3>
          </div>

          {selectedInquiry ? (
            <>
              <dl className="detail-list">
                <div>
                  <dt>Customer Name 客户名称</dt>
                  <dd>{selectedInquiry.customerName}</dd>
                </div>
                <div>
                  <dt>Country 国家</dt>
                  <dd>{selectedInquiry.country}</dd>
                </div>
                <div>
                  <dt>Product Interest 意向产品</dt>
                  <dd>{selectedInquiry.productInterest}</dd>
                </div>
                <div>
                  <dt>Quantity 数量</dt>
                  <dd>{selectedInquiry.quantity}</dd>
                </div>
                <div>
                  <dt>Requirement 客户需求</dt>
                  <dd>{selectedInquiry.requirement}</dd>
                </div>
                <div>
                  <dt>Current Status 当前状态</dt>
                  <dd>{statusDisplayMap[selectedInquiry.currentStatus]}</dd>
                </div>
                <div>
                  <dt>Next Action 下一步动作</dt>
                  <dd>{selectedInquiry.nextAction}</dd>
                </div>
                <div>
                  <dt>Deadline 截止时间</dt>
                  <dd>{selectedInquiry.deadline}</dd>
                </div>
                <div>
                  <dt>Priority 优先级</dt>
                  <dd>{priorityDisplayMap[selectedInquiry.priority]}</dd>
                </div>
              </dl>

              <div className="detail-actions">
                <button className="primary-button" type="button" onClick={() => onGenerateFollowUpEmail(selectedInquiry)}>
                  Generate Follow-up Email / 生成跟进邮件
                </button>
                <button className="secondary-button" type="button" onClick={() => onMarkFollowed(selectedInquiry.id)}>
                  Mark as Followed / 标记为已跟进
                </button>
              </div>

              {feedbackMessage ? <div className="inline-toast">{feedbackMessage}</div> : null}
            </>
          ) : (
            <p className="empty-state">请选择一个客户查看跟进详情。</p>
          )}
        </aside>
      </div>
    </section>
  );
}

export default InquiryTable;
