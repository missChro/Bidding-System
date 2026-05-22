import { useState } from 'react';
import { materials } from '../data/mock.js';

const CATS = ['全部', '资质', '业绩', '人员', '承诺函', '偏离表', '公司介绍'];
const TAGS_ALL = ['全部', '国网', '南网', '通用', 'PMP', '注册工程师', '配网', '变电', '通信'];

const catIcon = { '资质': '🏅', '业绩': '🏗', '人员': '👤', '承诺函': '📄', '偏离表': '📋', '公司介绍': '🏢' };
const catColor = { '资质': 'var(--accent)', '业绩': 'var(--teal)', '人员': 'var(--amber)', '承诺函': 'var(--purple)', '偏离表': 'var(--red)', '公司介绍': '#3fb9b9' };

export default function Library() {
  const [cat, setCat] = useState('全部');
  const [tag, setTag] = useState('全部');
  const [search, setSearch] = useState('');
  const [view, setView] = useState('grid');

  const filtered = materials.filter(m =>
    (cat === '全部' || m.category === cat) &&
    (tag === '全部' || m.tags.includes(tag)) &&
    (search === '' || m.name.includes(search))
  );

  return (
    <div>
      {/* Stats row */}
      <div className="stat-grid mb-24" style={{ gridTemplateColumns: 'repeat(6, 1fr)' }}>
        {[
          { label: '全部', val: materials.length, color: 'var(--text-primary)' },
          { label: '资质', val: materials.filter(m => m.category === '资质').length, color: 'var(--accent)' },
          { label: '业绩', val: materials.filter(m => m.category === '业绩').length, color: 'var(--teal)' },
          { label: '人员', val: materials.filter(m => m.category === '人员').length, color: 'var(--amber)' },
          { label: '承诺函', val: materials.filter(m => m.category === '承诺函').length, color: 'var(--purple)' },
          { label: '偏离表', val: materials.filter(m => m.category === '偏离表').length, color: 'var(--red)' },
        ].map(s => (
          <div key={s.label} className="stat-card" style={{ padding: '12px 14px', cursor: 'pointer' }} onClick={() => setCat(s.label)}>
            <div className="stat-val" style={{ fontSize: 22, color: s.color }}>{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <div className="flex align-center justify-between mb-16">
        <div className="flex gap-8 align-center">
          <input type="search" placeholder="搜索素材..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 200 }} />
          <div className="chip-row">
            {CATS.map(c => <span key={c} className={`tag${cat === c ? ' active' : ''}`} onClick={() => setCat(c)}>{c}</span>)}
          </div>
        </div>
        <div className="flex gap-8">
          <button className="btn btn-sm" onClick={() => setView(v => v === 'grid' ? 'list' : 'grid')}>
            {view === 'grid' ? '≡ 列表' : '⊞ 网格'}
          </button>
          <button className="btn btn-primary btn-sm">＋ 添加素材</button>
        </div>
      </div>

      {/* Tag filter */}
      <div className="chip-row mb-16">
        {TAGS_ALL.map(t => <span key={t} className={`tag${tag === t ? ' active' : ''}`} onClick={() => setTag(t)}>{t}</span>)}
      </div>

      {/* Results */}
      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
        共 {filtered.length} 条结果
      </div>

      {view === 'grid' ? (
        <div className="grid-3 gap-16">
          {filtered.map(m => (
            <div key={m.id} className="card" style={{ cursor: 'pointer', padding: '14px 16px' }}>
              <div className="flex align-center justify-between mb-12">
                <div style={{
                  width: 36, height: 36, borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 18
                }}>{catIcon[m.category] || '📁'}</div>
                <div className="flex gap-6 align-center">
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 600, color: m.score >= 90 ? 'var(--teal)' : 'var(--amber)' }}>{m.score}</span>
                </div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.4, marginBottom: 8 }}>{m.name}</div>
              <div className="chip-row mb-12">
                <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 3, background: 'var(--bg-elevated)', color: catColor[m.category] || 'var(--text-secondary)', fontFamily: 'var(--mono)' }}>{m.category}</span>
                {m.tags.map(t => <span key={t} className="tag" style={{ fontSize: 10 }}>{t}</span>)}
              </div>
              <div className="flex justify-between" style={{ fontSize: 11, color: 'var(--text-muted)', borderTop: '1px solid var(--border-light)', paddingTop: 10 }}>
                <span>使用 {m.used} 次</span>
                {m.validTo && <span style={{ fontFamily: 'var(--mono)' }}>有效至 {m.validTo}</span>}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>素材名称</th>
                <th>分类</th>
                <th>标签</th>
                <th>质量评分</th>
                <th>使用次数</th>
                <th>有效期</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(m => (
                <tr key={m.id}>
                  <td style={{ maxWidth: 260 }}>
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.name}</div>
                  </td>
                  <td>
                    <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 3, background: 'var(--bg-elevated)', color: catColor[m.category], fontFamily: 'var(--mono)' }}>{m.category}</span>
                  </td>
                  <td>
                    <div className="chip-row">{m.tags.map(t => <span key={t} className="tag" style={{ fontSize: 10 }}>{t}</span>)}</div>
                  </td>
                  <td>
                    <span style={{ fontFamily: 'var(--mono)', color: m.score >= 90 ? 'var(--teal)' : 'var(--amber)', fontWeight: 600 }}>{m.score}</span>
                  </td>
                  <td><span style={{ fontFamily: 'var(--mono)' }}>{m.used}</span></td>
                  <td><span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-muted)' }}>{m.validTo || '—'}</span></td>
                  <td>
                    <div className="flex gap-6">
                      <button className="btn btn-sm btn-ghost">编辑</button>
                      <button className="btn btn-sm">使用</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
