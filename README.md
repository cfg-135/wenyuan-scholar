<div align="center">

# 🎓 文源科技 · 学术与竞赛开源导航（WenYuan Scholar）

**面向全国大学生的学科竞赛 DDL 雷达 · 免版面费核心/SCI期刊库 · 学术会议追踪 · 专业成长路线图**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

---

## ✨ 核心亮点

1. **74+ 项高含金量学科竞赛全覆盖**：整合教育部《全国普通高校大学生竞赛分析报告》84 项白名单核心赛事及各细分工科行业顶赛，首批深度内置 **6 大频道**：
   - `全专业通用赛道`（国创赛/互联网+、挑战杯大挑/小挑、数模国赛/美赛、大创、节能减排等）
   - `纺织工程 · 轻化与服装`（纺织之光、全国纺织工训赛、溢达杯、绿色染整、绿棉杯、龙星杯针织、全国非织造、汇川杯纺织智能、SAMPE 复材、汉帛奖等）
   - `软件工程 / 计算机 / AI`（ICPC/CCPC、蓝桥杯、天梯赛、中国软件杯、服创、CISCN、华为ICT、CCF CSP、开源之夏等）
   - `材料科学与化学工程`（化工设计、化工实验、化学实验创新、全国金相、高分子实验、材料热处理、过程装备、SAMPE 等）
   - `飞行器设计与航空航天`（CADC、CUADC、周培源力学、工创飞行器仿真、AIAA DBF、无人机创新、IARC 等）
   - `电子信息与机械自动化`（电赛、智能车、RoboMaster/RoboCon、集创赛、嵌入式大赛、西门子杯、机械创新、成图大赛等）
2. **🔥 期刊库重磅内置「免版面费」透明筛选与避坑系统**：
   - 清晰区分 **💎 钻石 OA（双向完全免费，如 JMLR / JOSS / BJNANO）**、**✅ 传统订阅免版面费**、**✅ 混合刊选非 OA 免费**、**💰 国内核心低费用** 与 **⚠️ 纯 OA 天价 APC 避坑提示**。
   - 一键开启「仅看免版面费期刊」，直击本科生与研究生发论文核心痛点。
3. **⏰ 实时 DDL 倒计时引擎 + 一键导出 `.ics` 手机日历**：
   - 仿 `ccfddl` 实时精准倒计时，支持跨年智能顺延，支持单条或从「我的清单」批量导出标准 RFC 5545 `.ics` 文件（自带提前 7 天与提前 1 天提醒），直接同步至 Apple Calendar / 华为日历 / Google Calendar / Outlook。
4. **🗺️ 仿 `roadmap.sh` 交互式大一→大四专业成长路线图**：
   - 为 6 大赛道定制职业发展路径与四年级打卡进度条，支持本地浏览器持久化保存。
5. **🧩 100% 插件化多专业架构 + 内置「开源共建 JSON 生成器」**：
   - 数据与前端完全解耦，其他专业同学只需在页面内填表生成标准 JSON 并提交 PR，即可秒级集成进文源主站！

---

## 🚀 本地运行与构建

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. 运行核心引擎与数据完整性自动化测试
npm test

# 4. 构建纯静态生产包（可直接部署至 GitHub Pages / Vercel / Cloudflare Pages）
npm run build
```

---

## 🤝 3 分钟为你的专业添加数据

详见 [CONTRIBUTING.md](./CONTRIBUTING.md)，或者直接打开网站右上角 **「开源共建」** 按钮可视化生成标准 JSON！

```text
src/data/
├── majors.ts                  # 专业元信息注册表
├── competitions/              # 按专业独立拆分的插件式竞赛数据目录
│   ├── general.ts             # 全专业通用
│   ├── textile.ts             # 纺织工程/轻化/服装
│   ├── cs.ts                  # 软件/计算机/AI
│   ├── chem_mat.ts            # 材料与化工
│   ├── aero.ts                # 飞行器设计/航空航天
│   ├── ee_me.ts               # 电子信息与机械自动化
│   └── index.ts               # 统一聚合导出
├── journals.ts                # 学术期刊库（含免版面费标签）
├── conferences.ts             # 国内外学术会议 DDL
└── roadmaps.ts                # 各专业大一→大四成长路线图
```

---

## 📄 开源协议

本项目基于 [MIT License](./LICENSE) 开源，欢迎 Star、Fork 与 PR 共建！
