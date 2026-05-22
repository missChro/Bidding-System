import { scorePoints, historyProjects } from '../data/mock.js';

const catColor = { '业绩': 'var(--teal)', '人员': 'var(--amber)', '资质': 'var(--accent)', '承诺函': 'var(--purple)', '服务': '#3fb9b9' };

export default function ScoreAnalysis() {
  const hit = scorePoints.filter(s => s.hit);
  const miss = scorePoints.filter(s => !s.hit);
  const total = scorePoints.reduce((s, p) => s + p.score, 0);
  const achieved = hit.reduce((s, p) => s + p.score, 0);

  return (
    <div>
      {/* Top stats */}
      <div className="stat-grid mb-24">
        <div className="stat-card">
          <div className="stat-val" style={{ color: 'var(--amber)', fontFamily: 'var(--mono)' }}>{achieved}<span style={{ fontSize: 14, color: 'var(--text-muted)' }}>/{total}</span></div>
          <div className="stat-label">当前得分预估</div>
        </div>
        <div className="stat-card">
          <div className="stat-val" style={{ color: 'var(--teal)' }}>{hit.length}</div>
          <div className="stat-label">已覆盖得分点</div>
        </div>
        <div className="stat-card">
          <div className="stat-val" style={{ color: 'var(--red)' }}>{miss.length}</div>
          <div className="stat-label">未覆盖得分点</div>
        </div>
        <div className="stat-card">
          <div className="stat-val" style={{ color: 'var(--teal)', fontFamily: 'var(--mono)' }}>75%</div>
          <div className="stat-label">历史中标率</div>
        </div>
      </div>

      <div className="grid-2 gap-16 mb-24">
        {/* Score points table */}
        <div>
          <div className="section-hd mb-12">
            <div className="section-title">得分点 — 应答对照表</div>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>共 {scorePoints.length} 个得分点</span>
          </div>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>得分点</th>
                  <th>分类</th>
                  <th>分值</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                {scorePoints.map((s, i) => (
                  <tr key={i}>
                    <td style={{ maxWidth: 200 }}>
                      <div style={{ fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.point}</div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2, fontFamily: 'var(--mono)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.answer}</div>
                    </td>
                    <td>
                      <span style={{ fontSize: 10, padding: '2px 6px', borderRadius: 3, background: 'var(--bg-elevated)', color: catColor[s.category] || 'var(--text-secondary)', fontFamily: 'var(--mono)' }}>{s.category}</span>
                    </td>
                    <td>
                      <span style={{ fontFamily: 'var(--mono)', fontWeight: 600, color: 'var(--text-primary)' }}>{s.score}</span>
                    </td>
                    <td>
                      <span className={`badge ${s.hit ? 'badge-green' : 'badge-red'}`}>{s.hit ? '已覆盖' : '缺失'}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right panel */}
        <div>
          {/* Category breakdown */}
          <div className="section-hd mb-12"><div className="section-title">分类得分分析</div></div>
          {Object.entries(
            scorePoints.reduce((acc, p) => {
              if (!acc[p.category]) acc[p.category] = { total: 0, achieved: 0 };
              acc[p.category].total += p.score;
              if (p.hit) acc[p.category].achieved += p.score;
              return acc;
            }, {})
          ).map(([cat, { total, achieved }]) => (
            <div className="score-row" key={cat}>
              <div className="score-meta">
                <span style={{ color: catColor[cat] || 'var(--text-secondary)' }}>{cat}</span>
                <span className="score-val">{achieved}/{total} 分</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(achieved / total) * 100}%`, background: catColor[cat] || 'var(--border)' }} />
              </div>
            </div>
          ))}

          {/* Missing items */}
          <div style={{ marginTop: 20 }}>
            <div className="section-hd mb-10"><div className="section-title" style={{ color: 'var(--red)' }}>⚠ 缺失得分点（需立即补充）</div></div>
            {miss.map((s, i) => (
              <div key={i} style={{ padding: '10px 12px', background: 'var(--red-dim)', border: '1px solid var(--red)', borderRadius: 'var(--radius-md)', marginBottom: 8 }}>
                <div className="flex justify-between align-center mb-4">
                  <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--red)' }}>{s.point}</span>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--red)' }}>-{s.score}分</span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>建议应答：{s.answer}</div>
              </div>
            ))}
          </div>

          {/* Historical score comparison */}
          <div style={{ marginTop: 20 }}>
            <div className="section-hd mb-10"><div className="section-title">历史得分对比</div></div>
            {historyProjects.slice(0, 4).map(p => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: p.result === '中标' ? 'var(--teal)' : 'var(--text-muted)', flexShrink: 0 }} />
                <div style={{ flex: 1, fontSize: 11, color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                <div style={{ width: 80, height: 3, background: 'var(--bg-elevated)', borderRadius: 2, overflow: 'hidden', flexShrink: 0 }}>
                  <div style={{ height: '100%', width: `${p.score}%`, background: p.result === '中标' ? 'var(--teal)' : 'var(--text-muted)', borderRadius: 2 }} />
                </div>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 11, fontWeight: 600, color: p.result === '中标' ? 'var(--teal)' : 'var(--text-muted)', flexShrink: 0 }}>{p.score}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
