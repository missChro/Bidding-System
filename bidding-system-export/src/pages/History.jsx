import { historyProjects } from '../data/mock.js';

export default function History() {
  const won = historyProjects.filter(p => p.result === '中标');
  const lost = historyProjects.filter(p => p.result === '未中标');
  const winRate = Math.round((won.length / historyProjects.length) * 100);
  const avgScore = Math.round(historyProjects.reduce((s, p) => s + p.score, 0) / historyProjects.length);

  return (
    <div>
      <div className="stat-grid mb-24">
        <div className="stat-card">
          <div className="stat-val">{historyProjects.length}</div>
          <div className="stat-label">历史项目</div>
        </div>
        <div className="stat-card">
          <div className="stat-val" style={{ color: 'var(--teal)' }}>{winRate}%</div>
          <div className="stat-label">中标率</div>
          <div className="stat-change stat-up">↑ 8% vs 去年</div>
        </div>
        <div className="stat-card">
          <div className="stat-val" style={{ fontFamily: 'var(--mono)' }}>{avgScore}</div>
          <div className="stat-label">平均商务得分</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">{won.length}</div>
          <div className="stat-label">中标项目数</div>
          <div className="stat-change stat-up">中标 {won.length} / 共 {historyProjects.length}</div>
        </div>
      </div>

      <div className="section-hd mb-16">
        <div className="section-title">全部历史标书</div>
        <div className="flex gap-8">
          <input type="search" placeholder="搜索项目..." style={{ width: 180 }} />
          <select style={{ width: 100 }}>
            <option>全部</option>
            <option>中标</option>
            <option>未中标</option>
          </select>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>项目名称</th>
              <th>标签</th>
              <th>完成日期</th>
              <th>商务得分</th>
              <th>合同金额</th>
              <th>结果</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {historyProjects.map(p => (
              <tr key={p.id}>
                <td style={{ maxWidth: 280 }}>
                  <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 500 }}>{p.name}</div>
                </td>
                <td><span className={`badge ${p.tag === '国网' ? 'badge-blue' : 'badge-purple'}`}>{p.tag}</span></td>
                <td><span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-muted)' }}>{p.date}</span></td>
                <td>
                  <div className="flex align-center gap-8">
                    <span style={{ fontFamily: 'var(--mono)', fontWeight: 600, color: p.score >= 88 ? 'var(--teal)' : p.score >= 80 ? 'var(--amber)' : 'var(--text-secondary)' }}>{p.score}</span>
                    <div style={{ width: 48, height: 3, background: 'var(--bg-elevated)', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${p.score}%`, background: p.score >= 88 ? 'var(--teal)' : 'var(--amber)', borderRadius: 2 }} />
                    </div>
                  </div>
                </td>
                <td><span style={{ fontFamily: 'var(--mono)' }}>{p.amount}</span></td>
                <td>
                  <span className={`badge ${p.result === '中标' ? 'badge-green' : 'badge-gray'}`}>{p.result}</span>
                </td>
                <td>
                  <div className="flex gap-6">
                    <button className="btn btn-sm btn-ghost">查看</button>
                    <button className="btn btn-sm">复用</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid-2 gap-16 mt-16">
        <div className="card">
          <div className="section-hd mb-12"><div className="section-title">中标项目分析</div></div>
          {won.map(p => (
            <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--border-light)' }}>
              <div className="dot dot-green" />
              <div style={{ flex: 1, fontSize: 12, color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 600, color: 'var(--teal)', flexShrink: 0 }}>{p.score}分</span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-muted)', flexShrink: 0 }}>{p.amount}</span>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="section-hd mb-12"><div className="section-title">得分分布</div></div>
          {[
            { range: '90+', count: historyProjects.filter(p => p.score >= 90).length, color: 'var(--teal)' },
            { range: '80-89', count: historyProjects.filter(p => p.score >= 80 && p.score < 90).length, color: 'var(--accent)' },
            { range: '70-79', count: historyProjects.filter(p => p.score >= 70 && p.score < 80).length, color: 'var(--amber)' },
            { range: '<70', count: historyProjects.filter(p => p.score < 70).length, color: 'var(--red)' },
          ].map(s => (
            <div key={s.range} className="score-row">
              <div className="score-meta">
                <span>{s.range} 分</span>
                <span className="score-val" style={{ color: s.color }}>{s.count} 个项目</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(s.count / historyProjects.length) * 100}%`, background: s.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
