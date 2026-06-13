import { pipelineStages } from '../data/mockData';
import type { Inquiry, InquiryStatus } from '../types';

interface PipelineBoardProps {
  inquiries: Inquiry[];
}

const stageDisplayMap: Record<InquiryStatus, string> = {
  'New Inquiry': 'New Inquiry 新询盘',
  Quoted: 'Quoted 已报价',
  'Sample Requested': 'Sample Requested 样品沟通',
  Negotiating: 'Negotiating 洽谈中',
  'Follow-up': 'Follow-up 待跟进',
  'Potential Reorder': 'Potential Reorder 潜在复购',
};

function PipelineBoard({ inquiries }: PipelineBoardProps) {
  return (
    <section className="section section-muted" id="pipeline">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Order Follow-up Flow</p>
          <h2>订单跟进管道｜Follow-up Pipeline</h2>
        </div>
        <p className="section-description">
          Pipeline 用于把客户从询盘到复购的状态可视化，帮助跟单人员快速判断每个客户卡在哪个阶段，以及下一步该推进什么。标记跟进后，客户会进入
          Follow-up 阶段，并同步更新下一步动作。
        </p>
        <div className="pipeline-board">
          {pipelineStages.map((stage) => {
            const stageItems = inquiries.filter((inquiry) => inquiry.currentStatus === stage);

            return (
              <div className="pipeline-column" key={stage}>
                <div className="pipeline-column-header">
                  <h3>{stageDisplayMap[stage]}</h3>
                  <span>{stageItems.length}</span>
                </div>
                <div className="pipeline-card-list">
                  {stageItems.map((inquiry) => (
                    <article className="pipeline-card" key={inquiry.id}>
                      <div>
                        <strong>{inquiry.customerName}</strong>
                        <span>{inquiry.country}</span>
                      </div>
                      <p>{inquiry.requirement}</p>
                      <small>下一步：{inquiry.nextAction}</small>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PipelineBoard;
