export const projects = [
  { id: 1, name: '某市供电局配网自动化系统采购', client: '国家电网某市供电局', code: 'GW-2024-0312', status: 'active', step: 2, score: 82, deadline: '2024-03-28', tag: '国网', amount: '680万' },
  { id: 2, name: '南方电网调度通信系统升级改造', client: '南方电网广东公司', code: 'NW-2024-0287', status: 'active', step: 3, score: 76, deadline: '2024-04-05', tag: '南网', amount: '1240万' },
  { id: 3, name: '某省电力公司变电站综合监控平台', client: '某省电力公司', code: 'GW-2024-0255', status: 'done', step: 5, score: 91, deadline: '2024-02-15', tag: '国网', amount: '430万' },
  { id: 4, name: '输电线路在线监测系统采购项目', client: '国家电网输电公司', code: 'GW-2024-0198', status: 'done', step: 5, score: 88, deadline: '2024-01-30', tag: '国网', amount: '920万' },
  { id: 5, name: '智能电表集中采购项目', client: '南方电网云南分公司', code: 'NW-2024-0143', status: 'pending', step: 1, score: null, deadline: '2024-04-20', tag: '南网', amount: '2100万' },
];

export const materials = [
  { id: 1, name: 'ISO9001质量管理体系认证证书', category: '资质', tags: ['通用'], validTo: '2025-12-31', score: 98, used: 47 },
  { id: 2, name: '安全生产许可证', category: '资质', tags: ['通用'], validTo: '2025-06-30', score: 96, used: 45 },
  { id: 3, name: '高新技术企业认定证书', category: '资质', tags: ['国网', '南网'], validTo: '2025-12-31', score: 92, used: 38 },
  { id: 4, name: '某省电网调度通信系统项目业绩', category: '业绩', tags: ['国网', '通信'], validTo: null, score: 95, used: 22 },
  { id: 5, name: '南网配网自动化改造项目业绩', category: '业绩', tags: ['南网', '配网'], validTo: null, score: 91, used: 18 },
  { id: 6, name: '变电站综合监控平台项目业绩', category: '业绩', tags: ['国网', '变电'], validTo: null, score: 89, used: 15 },
  { id: 7, name: '张明 — 项目经理（高级工程师）', category: '人员', tags: ['PMP', '高级'], validTo: '2026-03-01', score: 94, used: 31 },
  { id: 8, name: '李华 — 技术负责人（一级注册工程师）', category: '人员', tags: ['注册工程师'], validTo: '2025-09-01', score: 90, used: 28 },
  { id: 9, name: '标准商务承诺函（国网版）', category: '承诺函', tags: ['国网'], validTo: null, score: 97, used: 43 },
  { id: 10, name: '标准商务承诺函（南网版）', category: '承诺函', tags: ['南网'], validTo: null, score: 96, used: 39 },
  { id: 11, name: '偏离表模板（通用）', category: '偏离表', tags: ['通用'], validTo: null, score: 95, used: 42 },
  { id: 12, name: '公司简介（电网行业版）', category: '公司介绍', tags: ['国网', '南网'], validTo: null, score: 88, used: 50 },
];

export const templates = [
  { id: 1, name: '法定代表人授权委托书', type: '固定模板', vars: ['授权人', '被授权人', '项目名称', '日期'], used: 38 },
  { id: 2, name: '商务承诺函', type: '固定模板', vars: ['招标人', '项目名称', '招标编号', '交货期', '质保期', '日期'], used: 43 },
  { id: 3, name: '偏离表', type: '固定模板', vars: ['项目名称', '招标编号', '条款号', '偏离内容'], used: 41 },
  { id: 4, name: '资格声明函', type: '固定模板', vars: ['公司名称', '招标人', '项目名称', '日期'], used: 35 },
  { id: 5, name: '售后服务承诺函', type: '固定模板', vars: ['招标人', '服务响应时间', '质保年限', '日期'], used: 29 },
  { id: 6, name: '公司简介模块', type: '可复用模块', vars: ['公司名称', '成立年份', '业务领域'], used: 50 },
  { id: 7, name: '服务体系介绍', type: '可复用模块', vars: ['服务范围', '响应时间', '驻场安排'], used: 44 },
  { id: 8, name: '运维能力说明', type: '可复用模块', vars: ['运维团队规模', '覆盖范围'], used: 37 },
];

export const scorePoints = [
  { point: '提供类似项目经验（合同金额≥500万）', category: '业绩', answer: '南网配网自动化改造项目业绩', score: 15, hit: true },
  { point: '提供驻场团队（含项目经理资质证明）', category: '人员', answer: '张明-项目经理配置方案', score: 10, hit: true },
  { point: '提供ISO9001质量认证', category: '资质', answer: 'ISO9001质量管理体系认证证书', score: 8, hit: true },
  { point: '提供售后承诺（≥3年质保）', category: '承诺函', answer: '标准商务承诺函（国网版）', score: 10, hit: false },
  { point: '高新技术企业认定', category: '资质', answer: '高新技术企业认定证书', score: 6, hit: true },
  { point: '提供本地化服务说明', category: '服务', answer: '本地化服务模块', score: 8, hit: false },
  { point: '提供安全生产许可证', category: '资质', answer: '安全生产许可证', score: 5, hit: true },
  { point: '人员持有PMP证书', category: '人员', answer: '张明-PMP证书复印件', score: 6, hit: true },
];

export const historyProjects = [
  { id: 1, name: '某省电力公司变电站综合监控平台', date: '2024-02-15', score: 91, result: '中标', amount: '430万', tag: '国网' },
  { id: 2, name: '输电线路在线监测系统采购项目', date: '2024-01-30', score: 88, result: '中标', amount: '920万', tag: '国网' },
  { id: 3, name: '某市配电网自动化改造项目', date: '2023-12-20', score: 79, result: '未中标', amount: '560万', tag: '国网' },
  { id: 4, name: '南方电网数字化运维平台', date: '2023-11-18', score: 85, result: '中标', amount: '1580万', tag: '南网' },
  { id: 5, name: '电力调度数据网改造项目', date: '2023-10-09', score: 72, result: '未中标', amount: '340万', tag: '南网' },
  { id: 6, name: '变电站智能辅助系统采购', date: '2023-09-25', score: 94, result: '中标', amount: '780万', tag: '国网' },
];
