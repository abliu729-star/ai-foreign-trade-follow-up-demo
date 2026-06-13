import { dashboardMetrics } from '../data/mockData';

interface DashboardProps {
  completionRate: number;
}

function Dashboard({ completionRate }: DashboardProps) {
  const metrics = dashboardMetrics.map((metric) =>
    metric.label === 'Follow-up Completion Rate' ? { ...metric, value: `${completionRate}%` } : metric,
  );

  return (
    <section className="section section-muted" id="dashboard">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Performance Overview</p>
          <h2>数据看板｜Dashboard</h2>
        </div>
        <p className="section-description">
          该数据看板用于模拟外贸跟单中的关键结果指标，帮助跟进人员快速判断客户推进状态、响应效率和潜在订单机会。点击
          Mark as Followed 后，跟进完成率会在当前页面临时更新。
        </p>
        <div className="metrics-grid">
          {metrics.map((metric) => (
            <article className="metric-card" key={metric.label}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
              <small>{metric.note}</small>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
