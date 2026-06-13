import type { FollowUpLogItem } from '../types';

interface FollowUpLogProps {
  logs: FollowUpLogItem[];
}

function FollowUpLog({ logs }: FollowUpLogProps) {
  return (
    <section className="section section-muted" id="follow-up-log">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Action Records</p>
          <h2>跟进记录｜Follow-up Log</h2>
        </div>
        <p className="section-description">
          每次点击 Mark as Followed 后，系统会新增一条临时跟进记录，体现每个客户都有下一步动作，跟单工作是持续推进而不是被动记录。
        </p>

        <div className="log-panel">
          {logs.length > 0 ? (
            <ul className="log-list">
              {logs.map((log) => (
                <li key={log.id}>
                  <time>{log.time}</time>
                  <span>
                    {log.customerName} - {log.message}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-state">
              暂无跟进记录。请选择客户，生成英文跟进邮件后点击 Mark as Followed，记录会出现在这里。
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default FollowUpLog;
