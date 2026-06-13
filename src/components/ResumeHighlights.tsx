import { resumeHighlights } from '../data/mockData';

function ResumeHighlights() {
  return (
    <section className="section container" id="resume-highlights">
      <div className="section-heading">
        <p className="eyebrow">Job Application Value</p>
        <h2>Resume Highlights｜简历亮点</h2>
      </div>
      <p className="section-description">
        以下内容可以直接对应到简历中的个人作品描述，重点体现外贸跟单岗位需要的结果导向、英文沟通、AI 工具和订单跟进能力。
      </p>
      <div className="highlight-grid">
        {resumeHighlights.map((item) => (
          <article className="resume-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <small>{item.english}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ResumeHighlights;
