import { useState } from 'react';

const STEPS = [
  { id: 1, label: '上传招标文件', desc: 'AI 解析商务评分标准、资格条件、响应要求' },
  { id: 2, label: '确认响应点', desc: '自动拆解 · 人工审核 · 分类标注' },
  { id: 3, label: '素材匹配', desc: '业绩 / 资质 / 人员 / 模板推荐' },
  { id: 4, label: '自动拼装', desc: '生成偏离表、承诺函、商务应答' },
  { id: 5, label: '审核 & 导出', desc: '人工审核 · Word 格式导出' },
];

const RESPONSE_POINTS = [
  { id: 1, cat: '资质', item: '企业资质证明', req: 'ISO9001 · 安全生产许可证', status: 'matched' },
  { id: 2, cat: '业绩', item: '类似项目业绩', req: '需提供3个500万以上项目', status: 'matched' },
  { id: 3, cat: '人员', item: '驻场团队配置', req: '项目经理 + 2名工程师', status: 'pending' },
  { id: 4, cat: '承诺函', item: '商务承诺函', req: '售后服务 · 交货期承诺', status: 'missing' },
  { id: 5, cat: '资质', item: '高新技术企业认定', req: '需提供证书复印件', status: 'matched' },
  { id: 6, cat: '承诺函', item: '廉洁承诺函', req: '标准格式，需法人签字', status: 'missing' },
  { id: 7, cat: '业绩', item: '财务状况证明', req: '近3年审计报告或财务报表', status: 'pending' },
];

const MATCHED_MATERIALS = [
  { name: 'ISO9001质量管理体系认证证书', cat: '资质', score: 98, reason: '完全匹配资质要求' },
  { name: '安全生产许可证', cat: '资质', score: 96, reason: '覆盖安全生产许可要求' },
  { name: '某省电网调度通信系统项目业绩', cat: '业绩', score: 91, reason: '合同金额680万，超过500万门槛' },
  { name: '张明 — 项目经理（高级工程师）', cat: '人员', score: 94, reason: '持有PMP证书，10年行业经验' },
  { name: '标准商务承诺函（国网版）', cat: '承诺函', score: 97, reason: '国网专版，覆盖全部承诺项' },
];

const ASSEMBLED = [
  { name: '商务目录', status: 'done' },
  { name: '商务应答函', status: 'done' },
  { name: '偏离表', status: 'done' },
  { name: '商务承诺函', status: 'generating' },
  { name: '授权委托书', status: 'todo' },
  { name: '类似业绩证明', status: 'todo' },
  { name: '人员配置说明', status: 'todo' },
  { name: '公司简介', status: 'todo' },
];

const statusStyle = {
  matched: { label: '已匹配', cls: 'badge-green' },
  pending: { label: '待确认', cls: 'badge-amber' },
  missing: { label: '未匹配', cls: 'badge-red' },
};

const catColors = { '资质': '#2f81f7', '业绩': '#3fb950', '人员': '#d29922', '承诺函': '#8b5cf6', '服务': '#3fb9b9' };

export default function Workflow() {
  const [step, setStep] = useState(2);
  const [catFilter, setCatFilter] = useState('全部');
  const cats = ['全部', '资质', '业绩', '人员', '承诺函'];

  const filtered = catFilter === '全部' ? RESPONSE_POINTS : RESPONSE_POINTS.filter(r => r.cat === catFilter);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 280px', gap: 16, height: '100%', minHeight: 0 }}>

      {/* Left — Steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>标书生成流程</div>
        {STEPS.map((s, i) => {
          const state = s.id < step ? 'done' : s.id === step ? 'active' : 'todo';
          return (
            <div key={s.id}>
              <div className={`step-item${state === 'active' ? ' active' : ''}${state === 'done' ? ' done' : ''}`} onClick={() => setStep(s.id)}>
                <div className={`step-num s-${state}`}>
                  {state === 'done' ? '✓' : s.id}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: state === 'active' ? 'var(--accent)' : 'var(--text-primary)', marginBottom: 2 }}>{s.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.desc}</div>
                </div>
              </div>
              {i < STEPS.length - 1 && <div className="step-connector" />}
            </div>
          );
        })}

        <div style={{ marginTop: 20, padding: '14px 16px', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>当前项目</div>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.4, marginBottom: 6 }}>某市供电局配网自动化系统采购</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--text-muted)' }}>GW-2024-0312</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--amber)', marginTop: 4 }}>截止 2024-03-28</div>
        </div>
      </div>

      {/* Center — Main content */}
      <div style={{ minWidth: 0, overflow: 'hidden' }}>
        {step === 1 && (
          <div>
            <div className="section-hd"><div className="section-title">上传招标文件</div></div>
            <div className="upload-zone mb-16">
              <div style={{ fontSize: 32, marginBottom: 10 }}>⬆</div>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 4 }}>拖入招标文件</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>支持 PDF / Word 格式，AI 自动解析商务评分标准</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--mono)', marginTop: 8 }}>或点击选择文件</div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>解析内容包括：</div>
            {['商务评分标准（各项分值）', '资格条件（必须满足项）', '商务要求（交货期/质保等）', '响应要求（需提供文件清单）'].map(t => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: '1px solid var(--border-light)', fontSize: 12, color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--teal)' }}>✓</span>{t}
              </div>
            ))}
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="section-hd">
              <div className="section-title">响应点确认</div>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>共 {RESPONSE_POINTS.length} 个响应点</span>
            </div>
            <div className="chip-row mb-16">
              {cats.map(c => (
                <span key={c} className={`tag${catFilter === c ? ' active' : ''}`} onClick={() => setCatFilter(c)}>
                  {c} {c === '全部' ? `(${RESPONSE_POINTS.length})` : `(${RESPONSE_POINTS.filter(r => r.cat === c).length})`}
                </span>
              ))}
            </div>
            {filtered.map(r => (
              <div key={r.id} className="doc-item" style={{ marginBottom: 6 }}>
                <div style={{ width: 4, height: 34, borderRadius: 2, background: catColors[r.cat] || '#888', flexShrink: 0 }} />
                <div className="doc-body">
                  <div className="doc-name">{r.item}</div>
                  <div className="doc-meta">{r.cat} · {r.req}</div>
                </div>
                <span className={`badge ${statusStyle[r.status].cls}`}>{statusStyle[r.status].label}</span>
              </div>
            ))}
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="section-hd">
              <div className="section-title">AI 素材匹配推荐</div>
              <span className="badge badge-green">已匹配 {MATCHED_MATERIALS.length} 条</span>
            </div>
            {MATCHED_MATERIALS.map(m => (
              <div key={m.name} className="card mb-12" style={{ padding: '12px 16px' }}>
                <div className="flex align-center justify-between mb-8">
                  <div className="flex align-center gap-8">
                    <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: catColors[m.cat] || '#888', background: 'var(--bg-elevated)', padding: '2px 7px', borderRadius: 3 }}>{m.cat}</span>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{m.name}</span>
                  </div>
                  <div className="flex align-center gap-8">
                    <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--teal)', fontWeight: 600 }}>{m.score}</span>
                    <button className="btn btn-sm btn-ghost">替换</button>
                    <button className="btn btn-sm">确认使用</button>
                  </div>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', padding: '6px 10px', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)' }}>
                  🤖 AI 推荐理由：{m.reason}
                </div>
              </div>
            ))}
          </div>
        )}

        {step === 4 && (
          <div>
            <div className="section-hd">
              <div className="section-title">商务标自动拼装</div>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>3/8 已完成</span>
            </div>
            {ASSEMBLED.map(a => (
              <div key={a.name} className="doc-item">
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: a.status === 'done' ? 'var(--teal)' : a.status === 'generating' ? 'var(--amber)' : 'var(--border)', flexShrink: 0 }} />
                <div className="doc-body">
                  <div className="doc-name">{a.name}</div>
                  <div className="doc-meta" style={{ color: a.status === 'generating' ? 'var(--amber)' : undefined }}>
                    {a.status === 'done' ? '拼装完成' : a.status === 'generating' ? 'AI 生成中...' : '等待处理'}
                  </div>
                </div>
                {a.status === 'done' && <button className="btn btn-sm btn-ghost">预览</button>}
                {a.status === 'generating' && <span className="badge badge-amber">生成中</span>}
              </div>
            ))}
          </div>
        )}

        {step === 5 && (
          <div>
            <div className="section-hd"><div className="section-title">审核 & 导出</div></div>
            <div className="card mb-16" style={{ borderColor: 'var(--teal)', background: 'var(--teal-dim)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 20 }}>✓</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--teal)' }}>标书拼装完成，可以导出</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>请下载后人工审核关键内容，确认签字盖章</div>
                </div>
              </div>
            </div>
            <div className="flex gap-12">
              <button className="btn btn-primary flex-1" style={{ justifyContent: 'center', padding: '10px' }}>⬇ 导出 Word 文档</button>
              <button className="btn flex-1" style={{ justifyContent: 'center', padding: '10px' }}>⬇ 导出 PDF</button>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-16">
          <button className="btn" onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}>← 上一步</button>
          <button className="btn btn-primary" onClick={() => setStep(Math.min(5, step + 1))} disabled={step === 5}>下一步 →</button>
        </div>
      </div>

      {/* Right — Score panel */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>商务得分预测</div>
        <div className="card mb-16" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 40, fontWeight: 600, fontFamily: 'var(--mono)', color: 'var(--amber)', lineHeight: 1 }}>82</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>/ 100 分（预估）</div>
        </div>
        {[
          { label: '资质完整度', val: 95, color: 'var(--teal)' },
          { label: '业绩匹配度', val: 80, color: 'var(--accent)' },
          { label: '人员配置', val: 60, color: 'var(--amber)' },
          { label: '承诺函覆盖', val: 40, color: 'var(--red)' },
        ].map(s => (
          <div className="score-row" key={s.label}>
            <div className="score-meta">
              <span>{s.label}</span>
              <span className="score-val" style={{ color: s.color }}>{s.val}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${s.val}%`, background: s.color }} />
            </div>
          </div>
        ))}

        <div style={{ marginTop: 20, fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>缺失项提醒</div>
        {['商务承诺函（未匹配）', '本地化服务说明（未匹配）'].map(w => (
          <div key={w} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '8px 10px', background: 'var(--red-dim)', border: '1px solid var(--red)', borderRadius: 'var(--radius-md)', marginBottom: 6 }}>
            <span style={{ color: 'var(--red)', fontSize: 12, flexShrink: 0 }}>⚠</span>
            <span style={{ fontSize: 11, color: 'var(--red)' }}>{w}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
