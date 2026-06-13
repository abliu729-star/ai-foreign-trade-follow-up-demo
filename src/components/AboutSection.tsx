const matchPoints = [
  '能理解客户询盘并提炼关键需求',
  '能用表格记录客户状态、Deadline 和下一步动作',
  '能借助 AI 工具生成和优化英文邮件',
  '能围绕询盘转化、订单推进和复购跟进开展工作',
  '能用结构化方式提高跟单效率，而不是只做被动记录',
];

function AboutSection() {
  return (
    <section className="section container" id="about">
      <div className="section-heading">
        <p className="eyebrow">Personal Positioning</p>
        <h2>为什么做这个 Demo</h2>
      </div>
      <p className="about-text">
        这个 Demo 不是为了展示复杂前端技术，而是为了模拟外贸跟单岗位中的真实工作流：如何接住客户询盘、整理需求、跟进报价、确认样品、记录订单状态，并在合适时间推动复购。通过这个作品，我希望展示自己具备结果导向意识、英文沟通基础、AI
        工具使用能力和结构化跟进能力。
      </p>
      <div className="match-card">
        <h3>岗位匹配点：</h3>
        <ul className="match-list">
          {matchPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default AboutSection;
