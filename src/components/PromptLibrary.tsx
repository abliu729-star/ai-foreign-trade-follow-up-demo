import { promptLibrary } from '../data/mockData';

function PromptLibrary() {
  return (
    <section className="section section-muted" id="prompt-library">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Reusable AI Prompts</p>
          <h2>外贸跟单 AI Prompt 库｜AI Prompt Library</h2>
        </div>
        <p className="section-description">
          本模块整理了外贸跟单场景中可以直接使用的 AI Prompt，用于英文邮件润色、客户需求总结、产品卖点提炼、报价跟进、异议处理和复购提醒，体现我对
          AI 工具在外贸工作中的实际应用理解。
        </p>
        <div className="prompt-grid">
          {promptLibrary.map((item) => (
            <article className="prompt-card" key={item.title}>
              <span>{item.scenario}</span>
              <h3>{item.title}</h3>
              <p>{item.prompt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PromptLibrary;
