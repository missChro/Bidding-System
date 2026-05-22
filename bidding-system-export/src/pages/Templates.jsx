import { useState } from 'react';
import { templates } from '../data/mock.js';

const typeColor = { '固定模板': 'var(--accent)', '可复用模块': 'var(--teal)', '可参数化内容': 'var(--amber)' };
const typeIcon = { '固定模板': '📄', '可复用模块': '🔧', '可参数化内容': '⚙' };

export default function Templates() {
  const [activeType, setActiveType] = useState('全部');
  const [selected, setSelected] = useState(null);

  const types = ['全部', '固定模板', '可复用模块'];
  const filtered = activeType === '全部' ? templates : templates.filter(t => t.type === activeType);
  const sel = selected !== null ? templates.find(t => t.id === selected) : null;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 20, minHeight: 0 }}>
      {/* Left */}
      <div>
        <div className="flex align-center justify-between mb-16">
          <div className="chip-row">
            {types.map(t => <span key={t} className={`tag${activeType === t ? ' active' : ''}`} onClick={() => setActiveType(t)}>{t}</span>)}
          </div>
          <button className="btn btn-primary btn-sm">＋ 新建模板</button>
        </div>

        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>共 {filtered.length} 个模板</div>

        <div className="grid-2 gap-12">
          {filtered.map(t => (
            <div
              key={t.id}
              className="card"
              style={{ cursor: 'pointer', padding: '14px 16px', borderColor: selected === t.id ? 'var(--accent)' : undefined, background: selected === t.id ? 'var(--accent-glow)' : undefined }}
              onClick={() => setSelected(selected === t.id ? null : t.id)}
            >
              <div className="flex align-center justify-between mb-10">
                <span style={{ fontSize: 20 }}>{typeIcon[t.type]}</span>
                <span style={{ fontSize: 10, fontFamily: 'var(--mono)', padding: '2px 7px', borderRadius: 3, background: 'var(--bg-elevated)', color: typeColor[t.type] }}>{t.type}</span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8, lineHeight: 1.4 }}>{t.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>
                {t.vars.length} 个变量 · 使用 {t.used} 次
              </div>
              <div className="chip-row">
                {t.vars.slice(0, 3).map(v => (
                  <span key={v} style={{ fontSize: 10, padding: '2px 7px', borderRadius: 3, background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-secondary)', fontFamily: 'var(--mono)' }}>
                    {'{{'}{v}{'}}'}
                  </span>
                ))}
                {t.vars.length > 3 && <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>+{t.vars.length - 3}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Variables reference */}
        <div style={{ marginTop: 24 }}>
          <div className="section-hd"><div className="section-title">可参数化变量说明</div></div>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <table className="data-table">
              <thead>
                <tr><th>变量名</th><th>说明</th><th>来源</th></tr>
              </thead>
              <tbody>
                {[
                  ['项目名称', '招标项目全称', '招标文件首页'],
                  ['招标编号', '采购文件编号', '招标文件首页'],
                  ['业主名称', '招标人全称', '招标文件首页'],
                  ['交货期', '合同约定天数', '招标文件商务条款'],
                  ['质保期', '质量保证年限', '招标文件技术要求'],
                  ['日期', '投标当日日期', '系统自动生成'],
                ].map(([v, d, s]) => (
                  <tr key={v}>
                    <td><code style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--accent)', background: 'var(--accent-dim)', padding: '1px 6px', borderRadius: 3 }}>{'{{'}{v}{'}}'}</code></td>
                    <td style={{ color: 'var(--text-secondary)' }}>{d}</td>
                    <td style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>{s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right — Preview */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>模板预览</div>
        {sel ? (
          <div className="card">
            <div className="flex align-center gap-10 mb-14" style={{ paddingBottom: 14, borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 24 }}>{typeIcon[sel.type]}</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{sel.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--mono)', marginTop: 2 }}>{sel.type} · 使用 {sel.used} 次</div>
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>需填写变量</div>
              {sel.vars.map(v => (
                <div key={v} style={{ marginBottom: 8 }}>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4 }}>{v}</div>
                  <input type="text" placeholder={`输入${v}...`} style={{ fontSize: 12 }} />
                </div>
              ))}
            </div>

            <div style={{ padding: '12px', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 6, fontFamily: 'var(--mono)' }}>模板内容预览</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                致：<span style={{ color: 'var(--accent)' }}>{'{{业主名称}}'}</span><br />
                项目名称：<span style={{ color: 'var(--accent)' }}>{'{{项目名称}}'}</span><br />
                招标编号：<span style={{ color: 'var(--accent)' }}>{'{{招标编号}}'}</span><br />
                <br />
                我方承诺在合同签订后 <span style={{ color: 'var(--accent)' }}>{'{{交货期}}'}</span> 天内完成交付，
                提供 <span style={{ color: 'var(--accent)' }}>{'{{质保期}}'}</span> 年质量保证期...
              </div>
            </div>

            <div className="flex gap-8">
              <button className="btn flex-1" style={{ justifyContent: 'center' }}>编辑模板</button>
              <button className="btn btn-primary flex-1" style={{ justifyContent: 'center' }}>生成文件</button>
            </div>
          </div>
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: 32, marginBottom: 10 }}>⊡</div>
            <div style={{ fontSize: 13 }}>选择左侧模板查看详情</div>
            <div style={{ fontSize: 11, marginTop: 4 }}>可填写变量并生成文件</div>
          </div>
        )}
      </div>
    </div>
  );
}
