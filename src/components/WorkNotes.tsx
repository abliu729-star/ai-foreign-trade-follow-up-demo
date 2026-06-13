const notes = [
  {
    zh: '明确客户需求',
    en: 'Clarify customer requirements',
  },
  {
    zh: '记录关键信息',
    en: 'Record key information',
  },
  {
    zh: '快速清晰回复',
    en: 'Reply fast and clearly',
  },
  {
    zh: '每个客户都有下一步动作',
    en: 'Track every next action',
  },
  {
    zh: '在截止时间前主动跟进',
    en: 'Follow up before deadline',
  },
  {
    zh: '借助 AI 工具提高效率',
    en: 'Use AI tools to improve efficiency',
  },
  {
    zh: '关注询盘到订单的转化',
    en: 'Focus on inquiry-to-order conversion',
  },
];

function WorkNotes() {
  return (
    <section className="section container" id="work-notes">
      <div className="section-heading">
        <p className="eyebrow">Working Method</p>
        <h2>结果导向工作方式｜Result-Oriented Work Notes</h2>
      </div>
      <p className="section-description">
        外贸跟单不是被动记录，而是围绕客户转化和订单推进持续跟进。本模块总结了我对结果导向跟单工作的理解。
      </p>
      <ul className="notes-list">
        {notes.map((note) => (
          <li key={note.en}>
            <strong>{note.zh}</strong>
            <span>{note.en}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default WorkNotes;
