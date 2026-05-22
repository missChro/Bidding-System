import { projects } from '../data/mock.js';

const statusMap = {
  active: { label: '进行中', cls: 'badge-blue' },
  done: { label: '已完成', cls: 'badge-green' },
  pending: { label: '待开始', cls: 'badge-gray' },
};

const stepLabels = ['', '上传文件', '响应点确认', '素材匹配', '自动拼装', '审核导出'];

export default function Dashboard({ onNav }) {
  const active = projects.filter(p => p.status === 'active');
  const done = projects.filter(p => p.status === 'done');
  const winRate = Math.round((done.filter((_, i) => i < 2).length / done.length) * 100);

  return (
    <div>
      {/* Stats */}
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-val">{projects.length}</div>
          <div className="stat-label">项目总数</div>
          <div className="stat-change stat-up">↑ 3 本月新增</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">{active.length}</div>
          <div className="stat-label">进行中</div>
          <div className="stat-change" style={{ color: 'var(--text-muted)' }}>最近更新 2h 前</div>
        </div>
        <div className="stat-card">
          <div className="stat-val" style={{ color: 'var(--teal)' }}>75%</div>
          <div className="stat-label">中标率</div>
          <div className="stat-change stat-up">↑ 8% vs 上季度</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">47</div>
          <div className="stat-label">素材库条目</div>
          <div className="stat-change stat-up">↑ 5 本月新增</div>
        </div>
      </div>

      <div className="grid-2 gap-16 mb-24">
        {/* Active projects */}
        <div>
          <div className="section-hd">
            <div className="section-title">进行中的标书</div>
            <button className="btn btn-primary btn-sm" onClick={() => onNav('workflow')}>＋ 新建标书</button>
          </div>
          {active.map(p => (
            <div key={p.id} className="card mb-12" style={{ cursor: 'pointer' }} onClick={() => onNav('workflow')}>
              <div className="flex align-center justify-between mb-8">
                <span className={`badge ${statusMap[p.status].cls}`}>{statusMap[p.status].label}</span>
                <span className="badge badge-gray">{p.tag}</span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 4, lineHeight: 1.4 }}>{p.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--mono)', marginBottom: 12 }}>{p.code} · 截止 {p.deadline}</div>
              <div className="flex align-center justify-between" style={{ marginBottom: 6 }}>
                <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>当前步骤：{stepLabels[p.step]}</span>
                <span style={{ fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--accent)' }}>Step {p.step}/5</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(p.step / 5) * 100}%`, background: 'var(--accent)' }} />
              </div>
              {p.score && (
                <div style={{ marginTop: 10, fontSize: 11, color: 'var(--text-secondary)' }}>
                  商务得分预估：<span style={{ color: p.score >= 85 ? 'var(--teal)' : 'var(--amber)', fontFamily: 'var(--mono)', fontWeight: 600 }}>{p.score}</span> / 100
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick actions + recent */}
        <div>
          <div className="section-hd"><div className="section-title">快捷入口</div></div>
          <div className="grid-2 gap-8 mb-16">
            {[
              { icon: '⊡', label: '承诺函模板', sub: '6个模板', nav: 'templates' },
              { icon: '⬡', label: '业绩库', sub: '47条记录', nav: 'library' },
              { icon: '◈', label: '人员库', sub: '23名人员', nav: 'library' },
              { icon: '◉', label: '评分分析', sub: '中标率75%', nav: 'score' },
            ].map(q => (
              <div key={q.label} className="card" style={{ cursor: 'pointer', padding: '14px 16px' }} onClick={() => onNav(q.nav)}>
                <div style={{ fontSize: 22, marginBottom: 8, lineHeight: 1 }}>{q.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{q.label}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--mono)', marginTop: 2 }}>{q.sub}</div>
              </div>
            ))}
          </div>

          <div className="section-hd"><div className="section-title">最近完成</div></div>
          {done.map(p => (
            <div key={p.id} className="doc-item" onClick={() => onNav('history')}>
              <div className="dot dot-green" />
              <div className="doc-body">
                <div className="doc-name">{p.name}</div>
                <div className="doc-meta">{p.code} · 得分 {p.score}</div>
              </div>
              <span className="badge badge-green">已完成</span>
            </div>
          ))}
        </div>
      </div>

      {/* Projects table */}
      <div className="section-hd">
        <div className="section-title">全部项目</div>
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>共 {projects.length} 个项目</span>
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>项目名称</th>
              <th>招标编号</th>
              <th>标签</th>
              <th>金额</th>
              <th>截止日期</th>
              <th>当前步骤</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(p => (
              <tr key={p.id} onClick={() => onNav('workflow')}>
                <td style={{ maxWidth: 280 }}><div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div></td>
                <td><span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-muted)' }}>{p.code}</span></td>
                <td><span className={`badge ${p.tag === '国网' ? 'badge-blue' : 'badge-purple'}`}>{p.tag}</span></td>
                <td><span style={{ fontFamily: 'var(--mono)' }}>{p.amount}</span></td>
                <td><span style={{ fontFamily: 'var(--mono)', fontSize: 12 }}>{p.deadline}</span></td>
                <td>{stepLabels[p.step]}</td>
                <td><span className={`badge ${statusMap[p.status].cls}`}>{statusMap[p.status].label}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
