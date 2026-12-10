export type RatingTier = 'Core-A' | 'Growth-B' | 'Watch-C';
export type InfraLinkType = 'IEPL' | 'IPLC' | 'BGP';
export type ComboRoleType = 'primary' | 'backup' | 'both';

export interface TariffTier {
  tierLabel: string;
  monthlyQuotaGb: number;
  monthlyRmb: number;
  annualRmb: number;
  isUnlimitedTime?: boolean;
  deviceLimit: string;
  cycleNote?: string;
}

export interface LedgerIssuer {
  issuerCode: string;
  entityTitle: string;
  ratingTier: RatingTier;
  foundedYear: number;
  foundedMonth: string;
  infraLink: InfraLinkType;
  infraDetail: string;
  cipherProtocols: string[];
  starterMonthlyRmb: number;
  annualizedRmb: number;
  costPerGigabyte: number;
  compositeIndex: number;
  promoPasscode: string;
  passcodeBenefit: string;
  iosCode?: string;
  paymentMethods: string;
  clientSupport: string;
  devicePolicy: string;
  targetPortal: string;
  comboRole: ComboRoleType;
  analystNote: string;
  supportsUnlimitedTime: boolean;
  supportsAiUnlock: boolean;
  peakLatencyMs: number;
  featuredRank?: number;
  tariffTiers: TariffTier[];
}

export interface ComboStrategyItem {
  strategySlug: string;
  title: string;
  subtitle: string;
  monthlyBudgetRmb: number;
  primaryCode: string;
  backupCode: string;
  rationale: string;
  targetAudience: string;
}

export interface IndexRankMetric {
  metricSlug: string;
  title: string;
  kicker: string;
  summary: string;
  filterDescription: string;
}

export interface MatchupPairItem {
  pairSlug: string;
  leftCode: string;
  rightCode: string;
  headline: string;
  verdict: string;
}

export interface HandbookEntryMeta {
  slug: string;
  title: string;
  osLabel: string;
  category: string;
  readMinutes: number;
  summary: string;
  updatedAt: string;
}

export const BRIEFING_EDITION = {
  volume: 'VOL.2027',
  calibratedAt: '2026-12-07',
  issuerCount: 15,
  tariffCount: 92,
  siteName: '机场试飞 · 2027精算研报',
  siteEn: 'JICHANGSF INFRASTRUCTURE BRIEFING',
  siteDomain: 'https://2027jichangsf.click',
} as const;

/**
 * 严格按照指定排序：
 * 1. 神行加速  2. 大佬云
 * 3-6. 榴莲云、闪电鼠、环球梯、云界线（随机排定）
 * 7. 极连云  8. 光速云
 * 9-15. 飞V、灵动云、闪跃、隐形人、梯子云、幕光加速、浪网（随机顺延）
 */
export const LEDGER_ISSUERS: LedgerIssuer[] = [
  {
    issuerCode: 'shenxing-jiasu',
    entityTitle: '神行加速',
    ratingTier: 'Core-A',
    foundedYear: 2025,
    foundedMonth: '2025年9月',
    infraLink: 'IEPL',
    infraDetail: 'IEPL 国际以太网专线',
    cipherProtocols: ['VLESS'],
    starterMonthlyRmb: 19.88,
    annualizedRmb: 8.0,
    costPerGigabyte: 0.133,
    compositeIndex: 96.8,
    promoPasscode: 'sx0077',
    passcodeBenefit: '8 折优惠券',
    iosCode: 'sxjs',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/shenxing-jiasu',
    comboRole: 'primary',
    analystNote: '年付特惠 ¥96/年（60GB/月）性价比极高，月付 ¥19.88 起叠加 8 折券 sx0077，另设 100GB–555GB 一次性不限时流量包，支持自研端与全平台通用订阅。',
    supportsUnlimitedTime: true,
    supportsAiUnlock: true,
    peakLatencyMs: 36,
    featuredRank: 1,
    tariffTiers: [
      { tierLabel: '神行-年付特惠版', monthlyQuotaGb: 60, monthlyRmb: 8.0, annualRmb: 96, deviceLimit: '不限设备', cycleNote: '仅年付，每30天刷新，重置包 ¥10' },
      { tierLabel: '神行·性价比包', monthlyQuotaGb: 100, monthlyRmb: 19.88, annualRmb: 190.88, deviceLimit: '不限设备', cycleNote: '季 ¥53.88 / 半年 ¥101.88 / 重置包 ¥9.88' },
      { tierLabel: '神行·基础包', monthlyQuotaGb: 150, monthlyRmb: 24.88, annualRmb: 238.88, deviceLimit: '不限设备', cycleNote: '季 ¥67.88 / 半年 ¥126.88 / 重置包 ¥12' },
      { tierLabel: '神行·进阶包', monthlyQuotaGb: 300, monthlyRmb: 38.88, annualRmb: 373.88, deviceLimit: '不限设备', cycleNote: '季 ¥104.88 / 半年 ¥198.88 / 重置包 ¥20' },
      { tierLabel: '神行·尊享包', monthlyQuotaGb: 666, monthlyRmb: 68.88, annualRmb: 661.88, deviceLimit: '不限设备', cycleNote: '季 ¥185.88 / 半年 ¥351.88 / 重置包 ¥33' },
      { tierLabel: '神行·不限时小包', monthlyQuotaGb: 100, monthlyRmb: 99.0, annualRmb: 99, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '一次性购买，永不过期' },
      { tierLabel: '神行·不限时大包', monthlyQuotaGb: 333, monthlyRmb: 298.0, annualRmb: 298, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '一次性购买，永不过期' },
      { tierLabel: '神行·不限时至尊包', monthlyQuotaGb: 555, monthlyRmb: 489.0, annualRmb: 489, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '一次性购买，永不过期' },
    ],
  },
  {
    issuerCode: 'dalaoyun',
    entityTitle: '大佬云',
    ratingTier: 'Core-A',
    foundedYear: 2024,
    foundedMonth: '2024年7月',
    infraLink: 'IEPL',
    infraDetail: 'IEPL 国际以太网专线',
    cipherProtocols: ['VLESS'],
    starterMonthlyRmb: 19.99,
    annualizedRmb: 8.0,
    costPerGigabyte: 0.133,
    compositeIndex: 95.9,
    promoPasscode: 'dly88',
    passcodeBenefit: '8 折券（限月付）',
    iosCode: 'dly',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/dalaoyun',
    comboRole: 'primary',
    analystNote: '老牌稳健 IEPL 专线，提供 ¥96/年 活动包与 ¥19.99 起多档周期套餐（月付 8 折券 dly88），并设 200GB/500GB 随心不限时包，全端不限设备。',
    supportsUnlimitedTime: true,
    supportsAiUnlock: true,
    peakLatencyMs: 38,
    featuredRank: 2,
    tariffTiers: [
      { tierLabel: '年付活动包', monthlyQuotaGb: 60, monthlyRmb: 8.0, annualRmb: 96, deviceLimit: '不限设备', cycleNote: '仅年付，每30天重置' },
      { tierLabel: '财云·福利版', monthlyQuotaGb: 100, monthlyRmb: 19.99, annualRmb: 188.99, deviceLimit: '不限设备', cycleNote: '季 ¥53.99 / 半年 ¥99.99' },
      { tierLabel: '初云·进阶版', monthlyQuotaGb: 150, monthlyRmb: 25.0, annualRmb: 238, deviceLimit: '不限设备', cycleNote: '季 ¥68 / 半年 ¥128' },
      { tierLabel: '凌云·基础版', monthlyQuotaGb: 300, monthlyRmb: 43.0, annualRmb: 408, deviceLimit: '不限设备', cycleNote: '季 ¥123 / 半年 ¥228' },
      { tierLabel: '御云·高级版', monthlyQuotaGb: 600, monthlyRmb: 73.0, annualRmb: 696, deviceLimit: '不限设备', cycleNote: '季 ¥210 / 半年 ¥388' },
      { tierLabel: '闲云·随心包', monthlyQuotaGb: 200, monthlyRmb: 268.0, annualRmb: 268, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '不限时，用完即止' },
      { tierLabel: '悠云·长享包', monthlyQuotaGb: 500, monthlyRmb: 498.0, annualRmb: 498, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '不限时，用完即止' },
    ],
  },
  {
    issuerCode: 'huanqiuti',
    entityTitle: '环球梯',
    ratingTier: 'Core-A',
    foundedYear: 2025,
    foundedMonth: '2025年1月',
    infraLink: 'IEPL',
    infraDetail: 'IEPL 国际以太网专线',
    cipherProtocols: ['VLESS'],
    starterMonthlyRmb: 19.0,
    annualizedRmb: 8.0,
    costPerGigabyte: 0.125,
    compositeIndex: 94.6,
    promoPasscode: 'HQ66',
    passcodeBenefit: '8 折优惠券',
    iosCode: 'hqt',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/huanqiuti',
    comboRole: 'both',
    analystNote: '档位覆盖最全的 IEPL 机构：从 ¥96/年 学生包到 1.2TB 极客版，另设 ¥39 30GB 永久备用包与 1TB 海量按量包，8 折券 HQ66 诚意十足。',
    supportsUnlimitedTime: true,
    supportsAiUnlock: true,
    peakLatencyMs: 40,
    featuredRank: 3,
    tariffTiers: [
      { tierLabel: '环球学生套餐', monthlyQuotaGb: 60, monthlyRmb: 8.0, annualRmb: 96, deviceLimit: '不限设备', cycleNote: '仅年付' },
      { tierLabel: '环球轻享', monthlyQuotaGb: 110, monthlyRmb: 19.0, annualRmb: 188, deviceLimit: '不限设备', cycleNote: '季 ¥54 / 半年 ¥102' },
      { tierLabel: '环球畅享', monthlyQuotaGb: 200, monthlyRmb: 29.0, annualRmb: 288, deviceLimit: '不限设备', cycleNote: '季 ¥82 / 半年 ¥156' },
      { tierLabel: '环球畅游', monthlyQuotaGb: 280, monthlyRmb: 39.0, annualRmb: 378, deviceLimit: '不限设备', cycleNote: '季 ¥111 / 半年 ¥210' },
      { tierLabel: '环球进阶', monthlyQuotaGb: 420, monthlyRmb: 52.0, annualRmb: 508, deviceLimit: '不限设备', cycleNote: '季 ¥148 / 半年 ¥280' },
      { tierLabel: '环球尊享', monthlyQuotaGb: 600, monthlyRmb: 69.0, annualRmb: 678, deviceLimit: '不限设备', cycleNote: '季 ¥196 / 半年 ¥372' },
      { tierLabel: '环球极客', monthlyQuotaGb: 1200, monthlyRmb: 128.0, annualRmb: 1250, deviceLimit: '不限设备', cycleNote: '季 ¥365 / 半年 ¥690' },
      { tierLabel: '环球备用包', monthlyQuotaGb: 30, monthlyRmb: 39.0, annualRmb: 39, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '永久有效' },
      { tierLabel: '环球海量包', monthlyQuotaGb: 1000, monthlyRmb: 688.0, annualRmb: 688, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '长效不限时' },
    ],
  },
  {
    issuerCode: 'shandianshu',
    entityTitle: '闪电鼠',
    ratingTier: 'Core-A',
    foundedYear: 2024,
    foundedMonth: '2024年8月',
    infraLink: 'IEPL',
    infraDetail: 'IEPL 国际以太网专线',
    cipherProtocols: ['VLESS', 'Shadowsocks'],
    starterMonthlyRmb: 19.88,
    annualizedRmb: 8.0,
    costPerGigabyte: 0.133,
    compositeIndex: 94.1,
    promoPasscode: 'sd88',
    passcodeBenefit: '8 折券（仅限月付）',
    iosCode: 'sds',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/shandianshu',
    comboRole: 'both',
    analystNote: '支持 VLESS / SS 双生态，¥96/年 限时钜惠小包与 ¥19.88 起月付档位每 30 天重置，并提供 200GB/500GB 专线独享不限时包。',
    supportsUnlimitedTime: true,
    supportsAiUnlock: true,
    peakLatencyMs: 41,
    featuredRank: 4,
    tariffTiers: [
      { tierLabel: '限时钜惠小包', monthlyQuotaGb: 60, monthlyRmb: 8.0, annualRmb: 96, deviceLimit: '不限设备', cycleNote: '仅年付，每30天刷新' },
      { tierLabel: '闪电鼠·性价版', monthlyQuotaGb: 100, monthlyRmb: 19.88, annualRmb: 188, deviceLimit: '不限设备', cycleNote: '季 ¥54 / 半年 ¥101' },
      { tierLabel: '闪电鼠·进阶版', monthlyQuotaGb: 150, monthlyRmb: 24.88, annualRmb: 238, deviceLimit: '不限设备', cycleNote: '季 ¥67 / 半年 ¥127' },
      { tierLabel: '闪电鼠·疾速版', monthlyQuotaGb: 250, monthlyRmb: 38.88, annualRmb: 384, deviceLimit: '不限设备', cycleNote: '季 ¥108 / 半年 ¥204' },
      { tierLabel: '闪电鼠·雷霆版', monthlyQuotaGb: 500, monthlyRmb: 68.88, annualRmb: 672, deviceLimit: '不限设备', cycleNote: '季 ¥189 / 半年 ¥357' },
      { tierLabel: '闪电鼠·专线独享 200G', monthlyQuotaGb: 200, monthlyRmb: 198.0, annualRmb: 198, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '一次性不限时' },
      { tierLabel: '闪电鼠·专线独享 500G', monthlyQuotaGb: 500, monthlyRmb: 468.0, annualRmb: 468, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '一次性不限时' },
    ],
  },
  {
    issuerCode: 'yunjiexian',
    entityTitle: '云界线',
    ratingTier: 'Core-A',
    foundedYear: 2024,
    foundedMonth: '2024年4月',
    infraLink: 'IEPL',
    infraDetail: 'IEPL 国际以太网专线',
    cipherProtocols: ['VLESS'],
    starterMonthlyRmb: 19.88,
    annualizedRmb: 8.0,
    costPerGigabyte: 0.133,
    compositeIndex: 93.7,
    promoPasscode: 'yjx888',
    passcodeBenefit: '8 折优惠券',
    iosCode: 'yjx',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/yunjiexian',
    comboRole: 'both',
    analystNote: '提供 50GB/100GB/200GB/500GB 四档一次性不限时流量包，¥48.88 即可入手 50G 永久备线，周期套餐叠加 8 折券 yjx888 表现均衡。',
    supportsUnlimitedTime: true,
    supportsAiUnlock: true,
    peakLatencyMs: 42,
    featuredRank: 5,
    tariffTiers: [
      { tierLabel: '云界线-年付特惠版', monthlyQuotaGb: 60, monthlyRmb: 8.0, annualRmb: 96, deviceLimit: '不限设备', cycleNote: '仅年付，按月重置' },
      { tierLabel: '云界线·性价包', monthlyQuotaGb: 100, monthlyRmb: 19.88, annualRmb: 212, deviceLimit: '不限设备', cycleNote: '季 ¥52 / 半年 ¥108' },
      { tierLabel: '云界线·基础包', monthlyQuotaGb: 150, monthlyRmb: 24.88, annualRmb: 268, deviceLimit: '不限设备', cycleNote: '季 ¥66 / 半年 ¥138' },
      { tierLabel: '云界线·进阶包', monthlyQuotaGb: 300, monthlyRmb: 38.88, annualRmb: 384, deviceLimit: '不限设备', cycleNote: '季 ¥108 / 半年 ¥216' },
      { tierLabel: '云界线·旗舰包', monthlyQuotaGb: 520, monthlyRmb: 68.88, annualRmb: 678, deviceLimit: '不限设备', cycleNote: '季 ¥190 / 半年 ¥364' },
      { tierLabel: '50G 不限时流量包', monthlyQuotaGb: 50, monthlyRmb: 48.88, annualRmb: 48.88, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '不限时，用完即止' },
      { tierLabel: '100G 不限时流量包', monthlyQuotaGb: 100, monthlyRmb: 98.88, annualRmb: 98.88, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '不限时，用完即止' },
      { tierLabel: '500G 尊享不限时包', monthlyQuotaGb: 500, monthlyRmb: 499.0, annualRmb: 499, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '永久有效' },
    ],
  },
  {
    issuerCode: 'liulianyun',
    entityTitle: '榴莲云',
    ratingTier: 'Core-A',
    foundedYear: 2024,
    foundedMonth: '2024年11月',
    infraLink: 'IEPL',
    infraDetail: 'IEPL 国际以太网专线',
    cipherProtocols: ['主流通用订阅'],
    starterMonthlyRmb: 24.0,
    annualizedRmb: 8.0,
    costPerGigabyte: 0.133,
    compositeIndex: 93.2,
    promoPasscode: 'll88',
    passcodeBenefit: '8 折优惠券',
    iosCode: 'lly',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/liulianyun',
    comboRole: 'both',
    analystNote: '含金枕小包年付特惠（¥96/年，60GB/月）与 140GB–800GB 大流量周期档位，叠加 8 折券 ll88 后单 GB 成本极具竞争力，另有防腐终身不限时包。',
    supportsUnlimitedTime: true,
    supportsAiUnlock: true,
    peakLatencyMs: 43,
    featuredRank: 6,
    tariffTiers: [
      { tierLabel: '金枕小包·年付特惠版', monthlyQuotaGb: 60, monthlyRmb: 8.0, annualRmb: 96, deviceLimit: '不限设备', cycleNote: '仅年付，每30天刷新' },
      { tierLabel: '小榴莲', monthlyQuotaGb: 140, monthlyRmb: 24.0, annualRmb: 230, deviceLimit: '不限设备', cycleNote: '季 ¥65 / 半年 ¥122' },
      { tierLabel: '好榴莲', monthlyQuotaGb: 260, monthlyRmb: 40.0, annualRmb: 384, deviceLimit: '不限设备', cycleNote: '季 ¥108 / 半年 ¥204' },
      { tierLabel: '猫山王', monthlyQuotaGb: 420, monthlyRmb: 60.0, annualRmb: 576, deviceLimit: '不限设备', cycleNote: '季 ¥162 / 半年 ¥306' },
      { tierLabel: '大黑刺', monthlyQuotaGb: 800, monthlyRmb: 100.0, annualRmb: 960, deviceLimit: '不限设备', cycleNote: '季 ¥270 / 半年 ¥510' },
      { tierLabel: '防腐小榴莲', monthlyQuotaGb: 100, monthlyRmb: 99.0, annualRmb: 99, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '终身不限时' },
      { tierLabel: '防腐大榴莲', monthlyQuotaGb: 500, monthlyRmb: 498.0, annualRmb: 498, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '终身不限时' },
    ],
  },
  {
    issuerCode: 'jilianyun',
    entityTitle: '极连云',
    ratingTier: 'Growth-B',
    foundedYear: 2024,
    foundedMonth: '2024年10月',
    infraLink: 'IPLC',
    infraDetail: '全 IPLC 国际内网专线（最高 2.5Gbps）',
    cipherProtocols: ['Trojan', 'Shadowsocks'],
    starterMonthlyRmb: 20.0,
    annualizedRmb: 16.0,
    costPerGigabyte: 0.13,
    compositeIndex: 91.5,
    promoPasscode: '官网实时优惠',
    passcodeBenefit: '全节点 1x 倍率',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/jilianyun',
    comboRole: 'primary',
    analystNote: '全 IPLC 专线接入，最高提供 2.5Gbps 峰值速率，全节点 1x 计费倍率且不限设备，原生 IP 解锁各大流媒体及 ChatGPT、TikTok。',
    supportsUnlimitedTime: false,
    supportsAiUnlock: true,
    peakLatencyMs: 35,
    tariffTiers: [
      { tierLabel: 'IPLC 轻量标准版', monthlyQuotaGb: 150, monthlyRmb: 20.0, annualRmb: 192, deviceLimit: '不限设备', cycleNote: '全节点 1x 倍率，官网实时档位为准' },
      { tierLabel: 'IPLC 高速进阶版', monthlyQuotaGb: 350, monthlyRmb: 42.0, annualRmb: 400, deviceLimit: '不限设备', cycleNote: '最高 2.5Gbps 带宽，原生 IP 解锁' },
    ],
  },
  {
    issuerCode: 'guangsuyun',
    entityTitle: '光速云',
    ratingTier: 'Growth-B',
    foundedYear: 2025,
    foundedMonth: '2025年3月',
    infraLink: 'IEPL',
    infraDetail: 'IEPL 专线 / 企业级内网专线',
    cipherProtocols: ['Trojan', 'Shadowsocks', 'VLESS'],
    starterMonthlyRmb: 25.0,
    annualizedRmb: 8.25,
    costPerGigabyte: 0.12,
    compositeIndex: 90.8,
    promoPasscode: '直降年付价',
    passcodeBenefit: '全节点 1x 倍率',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/guangsuyun',
    comboRole: 'both',
    analystNote: '轻量B版 ¥99/年（69GB/月）与致敬斯诺克 147 永久C套餐（¥147/247GB 不限时）极具特色，高阶还提供纯净静态原生家宽 IP 定制。',
    supportsUnlimitedTime: true,
    supportsAiUnlock: true,
    peakLatencyMs: 41,
    tariffTiers: [
      { tierLabel: '光速云·轻量B版', monthlyQuotaGb: 69, monthlyRmb: 8.25, annualRmb: 99, deviceLimit: '不限设备', cycleNote: '仅年付，每30天刷新' },
      { tierLabel: '致敬斯诺克147永久C套餐', monthlyQuotaGb: 247, monthlyRmb: 147.0, annualRmb: 147, isUnlimitedTime: true, deviceLimit: '不限设备', cycleNote: '一次性不限时，永久不过期' },
      { tierLabel: '光速云·极速A版', monthlyQuotaGb: 168, monthlyRmb: 25.0, annualRmb: 179, deviceLimit: '不限设备', cycleNote: '季 ¥74 / 半年 ¥94' },
      { tierLabel: '光速云·流光C版', monthlyQuotaGb: 268, monthlyRmb: 34.0, annualRmb: 249, deviceLimit: '不限设备', cycleNote: '季 ¥96 / 半年 ¥147' },
      { tierLabel: '光速云·量子B版', monthlyQuotaGb: 568, monthlyRmb: 68.0, annualRmb: 667, deviceLimit: '不限设备', cycleNote: '季 ¥198 / 半年 ¥375' },
      { tierLabel: '光速云·无界A版', monthlyQuotaGb: 938, monthlyRmb: 138.0, annualRmb: 998, deviceLimit: '不限设备', cycleNote: '季 ¥398 / 半年 ¥567' },
      { tierLabel: '光速云·定制套餐', monthlyQuotaGb: 500, monthlyRmb: 680.0, annualRmb: 8160, deviceLimit: '不限设备', cycleNote: '纯净静态原生家宽 IP' },
    ],
  },
  {
    issuerCode: 'feiv',
    entityTitle: '飞V (FlyV)',
    ratingTier: 'Growth-B',
    foundedYear: 2024,
    foundedMonth: '2024年3月',
    infraLink: 'IEPL',
    infraDetail: 'IEPL 专线 + BGP Anycast 多线调度',
    cipherProtocols: ['QUIC/HTTP3', '主流代理协议'],
    starterMonthlyRmb: 25.0,
    annualizedRmb: 8.25,
    costPerGigabyte: 0.127,
    compositeIndex: 89.6,
    promoPasscode: '年付立省',
    passcodeBenefit: '不限速不限设备',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/feiv',
    comboRole: 'primary',
    analystNote: '提供 ¥99/年 轻量版（65GB/月）至 1.8TB 商业方案及 ¥680/月 原生 IP 独享黄金专线，支持 QUIC/HTTP3 专线调度。',
    supportsUnlimitedTime: false,
    supportsAiUnlock: true,
    peakLatencyMs: 44,
    tariffTiers: [
      { tierLabel: '年付标准轻量版', monthlyQuotaGb: 65, monthlyRmb: 8.25, annualRmb: 99, deviceLimit: '不限设备', cycleNote: '仅年付，不限速' },
      { tierLabel: '入门方案', monthlyQuotaGb: 150, monthlyRmb: 25.0, annualRmb: 255, deviceLimit: '不限设备', cycleNote: '季 ¥71.25 / 半年 ¥135' },
      { tierLabel: '进阶方案', monthlyQuotaGb: 380, monthlyRmb: 50.0, annualRmb: 510, deviceLimit: '不限设备', cycleNote: '季 ¥142.5 / 半年 ¥270' },
      { tierLabel: '高端方案', monthlyQuotaGb: 800, monthlyRmb: 110.0, annualRmb: 1122, deviceLimit: '不限设备', cycleNote: '季 ¥313.5 / 半年 ¥594' },
      { tierLabel: '商业方案', monthlyQuotaGb: 1800, monthlyRmb: 190.0, annualRmb: 1938, deviceLimit: '不限设备', cycleNote: '季 ¥541.5 / 半年 ¥1026' },
      { tierLabel: '原生IP·独享黄金专线', monthlyQuotaGb: 500, monthlyRmb: 680.0, annualRmb: 8160, deviceLimit: '不限设备', cycleNote: '独享原生 IP' },
    ],
  },
  {
    issuerCode: 'shanyue',
    entityTitle: '闪跃',
    ratingTier: 'Growth-B',
    foundedYear: 2024,
    foundedMonth: '2024年9月',
    infraLink: 'IPLC',
    infraDetail: '全 IPLC 纯专线',
    cipherProtocols: ['主流通用订阅'],
    starterMonthlyRmb: 24.0,
    annualizedRmb: 8.0,
    costPerGigabyte: 0.133,
    compositeIndex: 89.1,
    promoPasscode: '年付特惠',
    passcodeBenefit: '全节点 1x 倍率',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/shanyue',
    comboRole: 'primary',
    analystNote: '全 IPLC 纯专线架构，提供 ¥96/年（60GB/月）与 ¥180/年（120GB/月）双档高性价比年付版，最高支持 1TB 跃迁版。',
    supportsUnlimitedTime: false,
    supportsAiUnlock: true,
    peakLatencyMs: 39,
    tariffTiers: [
      { tierLabel: '闪跃年付版', monthlyQuotaGb: 60, monthlyRmb: 8.0, annualRmb: 96, deviceLimit: '不限设备', cycleNote: '全节点 x1 倍率' },
      { tierLabel: '闪跃年付版（高）', monthlyQuotaGb: 120, monthlyRmb: 15.0, annualRmb: 180, deviceLimit: '不限设备', cycleNote: '全节点 x1 倍率' },
      { tierLabel: '闪动 (Flicker)', monthlyQuotaGb: 150, monthlyRmb: 24.0, annualRmb: 230, deviceLimit: '不限设备', cycleNote: '季 ¥64 / 半年 ¥122' },
      { tierLabel: '飞跃 (Leap)', monthlyQuotaGb: 300, monthlyRmb: 44.0, annualRmb: 422, deviceLimit: '不限设备', cycleNote: '季 ¥118 / 半年 ¥224' },
      { tierLabel: '瞬移 (Teleport)', monthlyQuotaGb: 600, monthlyRmb: 84.0, annualRmb: 806, deviceLimit: '不限设备', cycleNote: '季 ¥226 / 半年 ¥428' },
      { tierLabel: '跃迁 (Warp)', monthlyQuotaGb: 1000, monthlyRmb: 134.0, annualRmb: 1315, deviceLimit: '不限设备', cycleNote: '季 ¥369 / 半年 ¥698' },
    ],
  },
  {
    issuerCode: 'lingdongyun',
    entityTitle: '灵动云',
    ratingTier: 'Growth-B',
    foundedYear: 2025,
    foundedMonth: '2025年5月',
    infraLink: 'IEPL',
    infraDetail: '专线接入',
    cipherProtocols: ['Trojan'],
    starterMonthlyRmb: 20.0,
    annualizedRmb: 8.25,
    costPerGigabyte: 0.118,
    compositeIndex: 88.7,
    promoPasscode: '穿云年付',
    passcodeBenefit: '1.0 倍率不限设备',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/lingdongyun',
    comboRole: 'both',
    analystNote: 'Trojan 原生专线，灵动·穿云年付特惠 ¥99/年享 70GB/月，月付拂风 ¥20 起，最高提供 1.5TB 凌霄版与独立带宽定制。',
    supportsUnlimitedTime: false,
    supportsAiUnlock: true,
    peakLatencyMs: 45,
    tariffTiers: [
      { tierLabel: '灵动·穿云', monthlyQuotaGb: 70, monthlyRmb: 8.25, annualRmb: 99, deviceLimit: '不限设备', cycleNote: '每30天刷新，不限速' },
      { tierLabel: '灵动·拂风', monthlyQuotaGb: 100, monthlyRmb: 20.0, annualRmb: 204, deviceLimit: '不限设备', cycleNote: '季 ¥57 / 半年 ¥108' },
      { tierLabel: '灵动·驭浪', monthlyQuotaGb: 300, monthlyRmb: 50.0, annualRmb: 510, deviceLimit: '不限设备', cycleNote: '季 ¥142.5 / 半年 ¥270' },
      { tierLabel: '灵动·破晓', monthlyQuotaGb: 700, monthlyRmb: 100.0, annualRmb: 1020, deviceLimit: '不限设备', cycleNote: '季 ¥285 / 半年 ¥540' },
      { tierLabel: '灵动·凌霄', monthlyQuotaGb: 1500, monthlyRmb: 180.0, annualRmb: 1836, deviceLimit: '不限设备', cycleNote: '季 ¥513 / 半年 ¥972' },
      { tierLabel: '至尊私人定制', monthlyQuotaGb: 500, monthlyRmb: 680.0, annualRmb: 8160, deviceLimit: '不限设备', cycleNote: '独立带宽、专属公网 IP' },
    ],
  },
  {
    issuerCode: 'tiziyun',
    entityTitle: '梯子云',
    ratingTier: 'Growth-B',
    foundedYear: 2025,
    foundedMonth: '2025年2月',
    infraLink: 'IEPL',
    infraDetail: 'BGP 三网优化 + IEPL 专线',
    cipherProtocols: ['VLESS'],
    starterMonthlyRmb: 25.0,
    annualizedRmb: 7.42,
    costPerGigabyte: 0.124,
    compositeIndex: 88.3,
    promoPasscode: '天梯年付¥89',
    passcodeBenefit: '月均低至 ¥7.42',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/tiziyun',
    comboRole: 'backup',
    analystNote: '天梯随行年度保活方案仅 ¥89/年（60GB/月，约 ¥7.42/月），全库最低年付门槛之一，深度适配 ChatGPT、Claude 与 4K/8K 流媒体。',
    supportsUnlimitedTime: false,
    supportsAiUnlock: true,
    peakLatencyMs: 46,
    tariffTiers: [
      { tierLabel: '天梯随行·年度保活', monthlyQuotaGb: 60, monthlyRmb: 7.42, annualRmb: 89, deviceLimit: '不限设备', cycleNote: '自动刷新，不限设备' },
      { tierLabel: '初阶网络·基础视界', monthlyQuotaGb: 125, monthlyRmb: 25.0, annualRmb: 255, deviceLimit: '不限设备', cycleNote: '季 ¥71.25 / 半年 ¥135' },
      { tierLabel: '中阶加速·极清多线', monthlyQuotaGb: 350, monthlyRmb: 60.0, annualRmb: 612, deviceLimit: '不限设备', cycleNote: '季 ¥171 / 半年 ¥324' },
      { tierLabel: '高阶专线·全球智联', monthlyQuotaGb: 750, monthlyRmb: 110.0, annualRmb: 1122, deviceLimit: '不限设备', cycleNote: '季 ¥313.5 / 半年 ¥594' },
      { tierLabel: '顶阶商业·全球骨干', monthlyQuotaGb: 1600, monthlyRmb: 190.0, annualRmb: 1938, deviceLimit: '不限设备', cycleNote: '季 ¥541.5 / 半年 ¥1026' },
      { tierLabel: '云端独享·私人定制', monthlyQuotaGb: 500, monthlyRmb: 680.0, annualRmb: 8160, deviceLimit: '不限设备', cycleNote: '独立带宽、独享公网 IP' },
    ],
  },
  {
    issuerCode: 'muguang',
    entityTitle: '幕光加速',
    ratingTier: 'Watch-C',
    foundedYear: 2025,
    foundedMonth: '2025年6月',
    infraLink: 'BGP',
    infraDetail: 'BGP 多线智能调度 + 专线级出口',
    cipherProtocols: ['Shadowsocks'],
    starterMonthlyRmb: 20.0,
    annualizedRmb: 9.08,
    costPerGigabyte: 0.13,
    compositeIndex: 87.2,
    promoPasscode: 'mm88',
    passcodeBenefit: '新人 8 折优惠',
    iosCode: 'mgjs',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/muguang',
    comboRole: 'both',
    analystNote: '公开档案亦称暮光加速（TwiLightNetwork），采用 BGP 多线智能调度 + 专线出口，新人 8 折券 mm88，iOS 识别码 mgjs，支持流媒体与 AI 全解锁。',
    supportsUnlimitedTime: false,
    supportsAiUnlock: true,
    peakLatencyMs: 49,
    tariffTiers: [
      { tierLabel: '暮光·年付轻量版', monthlyQuotaGb: 70, monthlyRmb: 9.08, annualRmb: 109, deviceLimit: '不限设备', cycleNote: '每30天刷新，x1 倍率' },
      { tierLabel: '暮光·基础版', monthlyQuotaGb: 120, monthlyRmb: 20.0, annualRmb: 204, deviceLimit: '不限设备', cycleNote: '季 ¥57 / 半年 ¥103' },
      { tierLabel: '暮光·标准版', monthlyQuotaGb: 240, monthlyRmb: 40.0, annualRmb: 408, deviceLimit: '不限设备', cycleNote: '季 ¥114 / 半年 ¥216' },
      { tierLabel: '暮光·旗舰版', monthlyQuotaGb: 700, monthlyRmb: 100.0, annualRmb: 1020, deviceLimit: '不限设备', cycleNote: '季 ¥285 / 半年 ¥540' },
      { tierLabel: '暮光·至尊版', monthlyQuotaGb: 1500, monthlyRmb: 180.0, annualRmb: 1836, deviceLimit: '不限设备', cycleNote: '季 ¥513 / 半年 ¥972' },
      { tierLabel: '独享私人定制节点', monthlyQuotaGb: 500, monthlyRmb: 680.0, annualRmb: 8160, deviceLimit: '不限设备', cycleNote: '独立带宽、独立公网 IP' },
    ],
  },
  {
    issuerCode: 'yinxingren',
    entityTitle: '隐形人',
    ratingTier: 'Watch-C',
    foundedYear: 2024,
    foundedMonth: '2024年12月',
    infraLink: 'IEPL',
    infraDetail: '全链路专线架构 + 云端多路智能优化',
    cipherProtocols: ['主流通用订阅'],
    starterMonthlyRmb: 24.0,
    annualizedRmb: 9.08,
    costPerGigabyte: 0.114,
    compositeIndex: 86.9,
    promoPasscode: '星耀年付',
    passcodeBenefit: '80GB/月 ¥109/年',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/yinxingren',
    comboRole: 'backup',
    analystNote: '星耀风暴年付版 ¥109/年即享 80GB/月，全节点统一 1x 倍率且不限在线设备，原生 IP 解锁主流流媒体与 AI 工具。',
    supportsUnlimitedTime: false,
    supportsAiUnlock: true,
    peakLatencyMs: 47,
    tariffTiers: [
      { tierLabel: '星耀风暴 365天不熄', monthlyQuotaGb: 80, monthlyRmb: 9.08, annualRmb: 109, deviceLimit: '不限设备', cycleNote: '每30天刷新' },
      { tierLabel: '隐形人·白银纪元', monthlyQuotaGb: 144, monthlyRmb: 24.0, annualRmb: 244.8, deviceLimit: '不限设备', cycleNote: '季 ¥68.4 / 半年 ¥129.6' },
      { tierLabel: '隐形人·黄金序列', monthlyQuotaGb: 360, monthlyRmb: 48.0, annualRmb: 489.6, deviceLimit: '不限设备', cycleNote: '季 ¥136.8 / 半年 ¥259.2' },
      { tierLabel: '隐形人·铂金至臻', monthlyQuotaGb: 750, monthlyRmb: 105.0, annualRmb: 1071, deviceLimit: '不限设备', cycleNote: '季 ¥299.25 / 半年 ¥567' },
      { tierLabel: '隐形人·钻石穹顶', monthlyQuotaGb: 1600, monthlyRmb: 185.0, annualRmb: 1887, deviceLimit: '不限设备', cycleNote: '季 ¥527.25 / 半年 ¥999' },
      { tierLabel: '王者定制版', monthlyQuotaGb: 500, monthlyRmb: 680.0, annualRmb: 8160, deviceLimit: '不限设备', cycleNote: '独立带宽' },
    ],
  },
  {
    issuerCode: 'langwang',
    entityTitle: '浪网 (WaveNet)',
    ratingTier: 'Watch-C',
    foundedYear: 2025,
    foundedMonth: '2025年4月',
    infraLink: 'BGP',
    infraDetail: 'BGP 多线智能调度 + 纯专线出口',
    cipherProtocols: ['VLESS'],
    starterMonthlyRmb: 30.0,
    annualizedRmb: 9.92,
    costPerGigabyte: 0.124,
    compositeIndex: 86.4,
    promoPasscode: 'lw888',
    passcodeBenefit: '新人首单 6 折（首月 ¥18）',
    iosCode: 'lw3',
    paymentMethods: '支付宝、微信、USDT',
    clientSupport: '自研客户端 + 通用订阅（Clash、Shadowrocket、Sing-box）',
    devicePolicy: '不限制设备数',
    targetPortal: '/go/langwang',
    comboRole: 'both',
    analystNote: '新人首单 6 折优惠券 lw888（首月低至 ¥18），iOS 识别码 lw3，最高提供 2.0TB 商业大流量档位，全节点 1x 倍率不限设备。',
    supportsUnlimitedTime: false,
    supportsAiUnlock: true,
    peakLatencyMs: 50,
    tariffTiers: [
      { tierLabel: '浪网·年付标准', monthlyQuotaGb: 80, monthlyRmb: 9.92, annualRmb: 119, deviceLimit: '不限设备', cycleNote: '每30天刷新，x1 倍率' },
      { tierLabel: '浪网·入门', monthlyQuotaGb: 150, monthlyRmb: 30.0, annualRmb: 306, deviceLimit: '不限设备', cycleNote: '季 ¥85.5 / 半年 ¥162' },
      { tierLabel: '浪网·进阶', monthlyQuotaGb: 400, monthlyRmb: 70.0, annualRmb: 714, deviceLimit: '不限设备', cycleNote: '季 ¥199.5 / 半年 ¥378' },
      { tierLabel: '浪网·高端', monthlyQuotaGb: 800, monthlyRmb: 120.0, annualRmb: 1224, deviceLimit: '不限设备', cycleNote: '季 ¥342 / 半年 ¥648' },
      { tierLabel: '浪网·商业', monthlyQuotaGb: 2000, monthlyRmb: 200.0, annualRmb: 2040, deviceLimit: '不限设备', cycleNote: '季 ¥570 / 半年 ¥1080' },
      { tierLabel: '浪网·定制线路包', monthlyQuotaGb: 500, monthlyRmb: 680.0, annualRmb: 8160, deviceLimit: '不限设备', cycleNote: '独享带宽、独立公网 IP' },
    ],
  },
];

export const COMBO_STRATEGIES: ComboStrategyItem[] = [
  {
    strategySlug: 'office-dual-iepl',
    title: '办公主备双线精算方案',
    subtitle: '神行加速 IEPL 主力 + 环球梯永久备用包',
    monthlyBudgetRmb: 19.2,
    primaryCode: 'shenxing-jiasu',
    backupCode: 'huanqiuti',
    rationale: '日常走神行加速 IEPL 专线保障晚高峰会议与 AI 编码，搭配环球梯 ¥39 永久备用包实现零月租防失联。',
    targetAudience: '远程开发 / 跨境办公 / AI 重度用户',
  },
  {
    strategySlug: 'budget-under-15',
    title: '百元年付双线保活组合',
    subtitle: '大佬云年付活动包 + 梯子云 ¥89 年度保活',
    monthlyBudgetRmb: 15.4,
    primaryCode: 'dalaoyun',
    backupCode: 'tiziyun',
    rationale: '两家年付合计仅 ¥185/年（月均 ¥15.4），每月合计 120GB 专线流量，双网异构冗余。',
    targetAudience: '学生群体 / 轻中度日常检索与办公',
  },
  {
    strategySlug: 'dev-iplc-zero-loss',
    title: '研发零丢包 IPLC + IEPL 双活组合',
    subtitle: '极连云全 IPLC 主力 + 云界线不限时备线',
    monthlyBudgetRmb: 24.1,
    primaryCode: 'jilianyun',
    backupCode: 'yunjiexian',
    rationale: '极连云 2.5Gbps 全 IPLC 负责 SSH 与高频 API，云界线 ¥48.88 不限时包兜底应急。',
    targetAudience: '全栈工程师 / 独立开发者 / 跨境团队',
  },
  {
    strategySlug: 'annual-under-150',
    title: '大流量影音 + 不限时省心组合',
    subtitle: '光速云 147 永久C套餐 + 闪跃 IPLC 年付',
    monthlyBudgetRmb: 14.1,
    primaryCode: 'shanyue',
    backupCode: 'guangsuyun',
    rationale: '闪跃 ¥96/年 覆盖日常 60GB，光速云 247GB 永久不限时包承接突发大流量与 4K 影音。',
    targetAudience: '长期自用 / 多设备家庭路由器部署',
  },
];

export const INDEX_RANK_METRICS: IndexRankMetric[] = [
  {
    metricSlug: 'under-10-rmb',
    title: '百元内年付（月均10元内）低门槛榜',
    kicker: 'ANNUALIZED FLOOR INDEX',
    summary: '精选年付折合月均 ≤ 10 元的 IEPL/IPLC 专线服务商，涵盖 ¥89–¥119/年高性价比保活档位。',
    filterDescription: 'annualizedRmb <= 10',
  },
  {
    metricSlug: 'under-20-primary',
    title: '20 元内主力推荐指数榜',
    kicker: 'PRIMARY VALUE INDEX',
    summary: '聚焦月付门槛 ≤ 20 元的黄金主力价格带，综合评估晚高峰延迟、AI 解锁与 8 折券后成本。',
    filterDescription: 'starterMonthlyRmb <= 20',
  },
  {
    metricSlug: 'annual-under-100',
    title: '百元内年付（≤¥99/年）精算榜',
    kicker: 'UNDER 100 ANNUAL INDEX',
    summary: '严格筛选年付总价 ≤ ¥99 的专线特惠档位，适合学生、轻度办公与多设备常备。',
    filterDescription: 'annualizedRmb <= 8.3',
  },
  {
    metricSlug: 'iepl-dedicated',
    title: 'IEPL 国际专线稳健度指数榜',
    kicker: 'IEPL INFRA INDEX',
    summary: '收录采用 IEPL 国际以太网专线的核心机构，重点对比神行、大佬云、环球梯等晚高峰表现。',
    filterDescription: 'infraLink === IEPL',
  },
  {
    metricSlug: 'iplc-intranet',
    title: '全 IPLC 内网专线指数榜',
    kicker: 'IPLC INFRA INDEX',
    summary: '针对极连云、闪跃等全 IPLC 纯内网专线机构进行独立延迟与稳定性精算。',
    filterDescription: 'infraLink === IPLC',
  },
  {
    metricSlug: 'unlimited-time-pack',
    title: '一次性不限时流量包备线榜',
    kicker: 'PAY-AS-YOU-GO INDEX',
    summary: '汇总提供永不过期按量流量包的 7 家机构（含 ¥39 环球备用包、¥48.88 云界线 50G、光速云 147 永久C）。',
    filterDescription: 'supportsUnlimitedTime === true',
  },
  {
    metricSlug: 'trojan-native',
    title: 'VLESS / Trojan 主流协议兼容榜',
    kicker: 'PROTOCOL INDEX',
    summary: '按协议架构筛选原生支持 VLESS 或 Trojan 的专线机构，全面适配 Clash、Shadowrocket 与 Sing-box。',
    filterDescription: 'VLESS or Trojan',
  },
  {
    metricSlug: 'ai-llm-unlock',
    title: 'AI 大模型（ChatGPT / Claude）解锁榜',
    kicker: 'AI UNLOCK INDEX',
    summary: '实测支持 ChatGPT、Claude、Gemini 原生访问与 4K 流媒体解锁的 15 家合规机构总览。',
    filterDescription: 'supportsAiUnlock === true',
  },
];

export const MATCHUP_PAIRS: MatchupPairItem[] = [
  {
    pairSlug: 'shenxing-jiasu-vs-dalaoyun',
    leftCode: 'shenxing-jiasu',
    rightCode: 'dalaoyun',
    headline: '神行加速 vs 大佬云：2027 第一与第二主力 IEPL 深度对决',
    verdict: '两者均支持 ¥96/年特惠与不限时包，神行 8 折券 sx0077 适用范围更广，大佬云开业更早。',
  },
  {
    pairSlug: 'huanqiuti-vs-yunjiexian',
    leftCode: 'huanqiuti',
    rightCode: 'yunjiexian',
    headline: '环球梯 vs 云界线：不限时备线包与多档周期套餐对比',
    verdict: '环球梯备线门槛低至 ¥39/30G 且最高达 1.2TB；云界线四档不限时包梯度均匀。',
  },
  {
    pairSlug: 'jilianyun-vs-guangsuyun',
    leftCode: 'jilianyun',
    rightCode: 'guangsuyun',
    headline: '极连云全 IPLC vs 光速云：高速带宽与 147 永久包对决',
    verdict: '追求 2.5Gbps 全 IPLC 选极连云；看重 ¥147/247GB 永久不限时包选光速云。',
  },
  {
    pairSlug: 'shandianshu-vs-liulianyun',
    leftCode: 'shandianshu',
    rightCode: 'liulianyun',
    headline: '闪电鼠 vs 榴莲云：¥96 年付小包与大流量周期档对比',
    verdict: '月付预算 20 元内选闪电鼠（¥19.88）；单月 400GB+ 大流量选榴莲云更具优势。',
  },
];

export const HANDBOOK_ARTICLES: HandbookEntryMeta[] = [
  {
    slug: 'windows-clash-verge-guide',
    title: 'Windows 10/11 Clash Verge Rev 完整配置、规则分流与 AI 节点锁定教程',
    osLabel: 'Windows',
    category: 'Windows 教程',
    readMinutes: 8,
    summary: '详解 Windows 平台 Clash Verge Rev 官方下载、TUN 虚拟网卡开启、一键订阅导入及 ChatGPT/Claude 独立分流规则配置。',
    updatedAt: '2026-12-07',
  },
  {
    slug: 'macos-clash-mihomo-guide',
    title: 'macOS（Apple Silicon / Intel）Clash Verge 与 Sing-box 配置实务教程',
    osLabel: 'macOS',
    category: 'macOS 教程',
    readMinutes: 8,
    summary: '针对 M1/M2/M3/M4 Mac 详解系统代理、增强模式（TUN）授权、终端命令行代理环境变量与双线自动故障转移配置。',
    updatedAt: '2026-12-07',
  },
  {
    slug: 'ios-shadowrocket-guide',
    title: 'iOS（iPhone / iPad）小火箭 Shadowrocket 与机场自研识别码使用全攻略',
    osLabel: 'iOS',
    category: 'iOS 教程',
    readMinutes: 7,
    summary: '涵盖美区 Apple ID 获取 Shadowrocket、神行(sxjs)/大佬云(dly)/环球梯(hqt)等 iOS 识别码使用及后台保活分流规则。',
    updatedAt: '2026-12-07',
  },
  {
    slug: 'android-clash-meta-guide',
    title: 'Android 安卓 Clash Meta（FlClash / v2rayNG）订阅导入与省电防杀后台教程',
    osLabel: 'Android',
    category: 'Android 教程',
    readMinutes: 7,
    summary: '提供安卓端官方开源客户端下载地址、分应用代理（绕过国内银行/视频 App）、5G 弱网切换与后台保活设置清单。',
    updatedAt: '2026-12-07',
  },
  {
    slug: 'linux-singbox-cli-guide',
    title: 'Linux（Ubuntu / Debian / Arch）Sing-box 与 Mihomo 命令行代理配置指南',
    osLabel: 'Linux',
    category: 'Linux 教程',
    readMinutes: 9,
    summary: '面向开发者详解 Linux 桌面与无头服务器部署 Mihomo/Sing-box systemd 服务、Docker/Git/APT 代理加速与透明网关。',
    updatedAt: '2026-12-07',
  },
  {
    slug: 'openwrt-router-guide',
    title: 'OpenWrt 软路由 OpenClash / PassWall 全家多设备透明代理部署教程',
    osLabel: 'OpenWrt',
    category: '软路由教程',
    readMinutes: 9,
    summary: '利用不限设备数 IEPL/IPLC 专线在 OpenWrt 软路由部署全家透明代理，涵盖 Fake-IP DNS 防污染、主备双线容灾与游戏主机加速。',
    updatedAt: '2026-12-07',
  },
];

export const TICKER_TOPICS = [
  { label: '百元内年付', href: '/index-rank/annual-under-100' },
  { label: '20元内主力', href: '/index-rank/under-20-primary' },
  { label: '月均10元内', href: '/index-rank/under-10-rmb' },
  { label: 'IEPL专线', href: '/index-rank/iepl-dedicated' },
  { label: '全IPLC内网', href: '/index-rank/iplc-intranet' },
  { label: '不限时流量包', href: '/index-rank/unlimited-time-pack' },
  { label: 'VLESS/Trojan', href: '/index-rank/trojan-native' },
  { label: '办公主备双线', href: '/combo/office-dual-iepl' },
  { label: 'iOS小火箭教程', href: '/handbook/ios-shadowrocket-guide' },
  { label: 'AI大模型解锁', href: '/index-rank/ai-llm-unlock' },
] as const;

export function getIssuerByCode(code: string): LedgerIssuer | undefined {
  return LEDGER_ISSUERS.find((item) => item.issuerCode === code);
}

export function getMedianStarterRmb(): number {
  const sorted = [...LEDGER_ISSUERS].map((i) => i.starterMonthlyRmb).sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? Number(((sorted[mid - 1] + sorted[mid]) / 2).toFixed(2))
    : Number(sorted[mid].toFixed(2));
}

export function getMedianCostPerGb(): number {
  const sorted = [...LEDGER_ISSUERS].map((i) => i.costPerGigabyte).sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? Number(((sorted[mid - 1] + sorted[mid]) / 2).toFixed(3))
    : Number(sorted[mid].toFixed(3));
}
