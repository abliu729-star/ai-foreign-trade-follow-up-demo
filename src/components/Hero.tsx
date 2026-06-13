const keywords = [
  '结果导向 Result-Oriented',
  '英文沟通 English Communication',
  'AI 工具 AI Tools',
  '订单跟进 Order Follow-up',
];

const workflowSteps = ['Inquiry 询盘', 'Quote 报价', 'Sample 样品', 'Order 订单', 'Reorder 复购'];

function Hero() {
  return (
    <header className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="tag-row" aria-label="Demo keywords">
            {keywords.map((keyword) => (
              <span className="keyword-tag" key={keyword}>
                {keyword}
              </span>
            ))}
          </div>
          <h1>AI 外贸跟单工作流 Demo</h1>
          <p className="hero-kicker">AI Foreign Trade Follow-up Workflow Demo</p>
          <p className="hero-subtitle">
            一个面向外贸跟单岗位的个人作品，模拟从客户询盘、需求整理、报价跟进、样品沟通到复购提醒的完整工作流，并展示
            AI 辅助英文沟通与订单跟进能力。
          </p>
        </div>

        <div className="workflow-visual" aria-label="Workflow overview">
          <div className="workflow-header">
            <span>跟单流程快照</span>
            <strong>Workflow Snapshot</strong>
          </div>
          <div className="workflow-line">
            {workflowSteps.map((step) => (
              <span key={step}>{step}</span>
            ))}
          </div>
          <div className="visual-note">
            <strong>下一步动作：</strong>
            <span>2 小时内回复客户，确认需求，记录关键信息，并设置下一次跟进时间。</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Hero;
