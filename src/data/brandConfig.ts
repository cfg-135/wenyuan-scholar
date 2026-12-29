/**
 * 文源科技品牌与开源引流配置中心：
 * 学长/负责人只需修改此处配置，全站底部引流条与开源入口自动生效！
 */
export interface BrandChannel {
  id: string;
  platform: string;
  label: string;
  handle: string;
  description: string;
  actionType: 'copy' | 'link';
  value: string;
  accentHex: string;
}

export const SITE_BRAND_CONFIG = {
  orgName: '文源科技 · WenYuan Tech',
  slogan: '用开源连接全国高校科创与学术信息差',
  githubRepo: 'https://github.com/cfg-135/wenyuan-scholar',
  channels: [
    {
      id: 'qq-group',
      platform: 'QQ 交流群',
      label: '文源科技 2026 招新与竞赛交流群',
      handle: '点击复制群号（配置可改）',
      description: '组队找队友、领免费论文模板与学长答疑',
      actionType: 'copy',
      value: '文源科技2026招新交流群（请联系负责人夏乾龙学长获取最新群号）',
      accentHex: '#2563eb',
    },
    {
      id: 'bilibili',
      platform: 'B 站官方号',
      label: 'Bilibili · 文源科技开源',
      handle: '@文源科技开源',
      description: '竞赛保姆级攻略、答辩录屏与开源项目拆解',
      actionType: 'copy',
      value: '文源科技开源',
      accentHex: '#fb7299',
    },
    {
      id: 'xiaohongshu',
      platform: '小红书',
      label: '小红书 · 竞赛与免版面费期刊',
      handle: '@文源学术导航',
      description: '每日更新紧迫 DDL 预警与免费 SCI 避坑帖',
      actionType: 'copy',
      value: '文源学术导航',
      accentHex: '#ff2442',
    },
    {
      id: 'github',
      platform: 'GitHub 开源',
      label: 'Star & 提 PR 共建你的专业站',
      handle: 'MIT 协议永久免费',
      description: '欢迎各高校、各专业同学提交 PR 扩充数据',
      actionType: 'copy',
      value: 'https://github.com/cfg-135/wenyuan-scholar',
      accentHex: '#18181b',
    },
  ] as BrandChannel[],
};
