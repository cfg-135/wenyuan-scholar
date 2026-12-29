import type { MajorRoadmap } from '../types/academic';

export const MAJOR_ROADMAPS: Record<string, MajorRoadmap> = {
  general: {
    majorId: 'general',
    headline: '大学生全周期「竞赛 × 科研 × 保研/求职」通用通关路线图',
    overview: '无论你身处哪个专业，大学四年的竞赛与学术积累都遵循“大一夯实通用技能 → 大二切入专业赛+进实验室 → 大三冲刺白名单国奖与免版面费论文 → 大四变现保研/名企 Offer”的黄金节奏。',
    careerTracks: [
      {
        name: '高绩点 + 保研深造路径',
        focus: '白名单 A 类国奖 + 国家级大创 + 1篇一作核心/SCI（优先免版面费）',
        keyCompetitions: ['中国国际大学生创新大赛', '挑战杯大挑', '全国大学生数学建模（国赛）'],
      },
      {
        name: '硬核技术 + 名企直通路径',
        focus: '垂直专业顶赛实操奖项 + GitHub 开源作品集 + 暑期名企实习',
        keyCompetitions: ['专业第一顶赛', '美赛 MCM/ICM', '中美青年创客大赛'],
      },
      {
        name: '创新创业 + 跨学科复合路径',
        focus: '跨院系组队（工科+经管+设计）打造可落地商业/专利闭环',
        keyCompetitions: ['中国国际大学生创新大赛', '挑战杯小挑', '三创赛'],
      },
    ],
    stages: [
      {
        grade: '大一 · 筑基与试水期',
        subtitle: '建立核心工具链，拿下第一张省级/国际入门奖状',
        goal: '掌握 Python/LaTeX/PPT 可视化，完成首次完整组队参赛体验',
        items: [
          {
            id: 'gen-s1-1',
            title: '搭建个人工具箱（Python / MATLAB / LaTeX / Git）',
            type: 'skill',
            description: '无论什么工科专业，数据处理、画科研级图表与规范排版都是竞赛和论文降维打击的核心竞争力。',
          },
          {
            id: 'gen-s1-2',
            title: '组队首战「美赛 MCM/ICM」或「三创赛 / 市调大赛」',
            type: 'competition',
            description: '寒假/春季低门槛体验完整 72-96 小时高强度团队协作与论文撰写，大一就能收获第一份含金量简历项。',
            recommendedTargets: ['美赛（MCM/ICM）', '三创赛', '大物实验/数学竞赛'],
          },
          {
            id: 'gen-s1-3',
            title: '主动了解学院实验室方向，寻找高年级学长带队',
            type: 'research',
            description: '不要自己闷头单打独斗，加入文源科技等科创社团或高年级大创团队，快速摸清本校保研加分目录。',
          },
        ],
      },
      {
        grade: '大二 · 实战与进组期',
        subtitle: '主攻教育部白名单核心赛，立项国家级大创',
        goal: '斩获 1-2 项白名单省一/国奖，进入导师课题组确立科研方向',
        items: [
          {
            id: 'gen-s2-1',
            title: '申报「国家级/省级大创项目」获取启动经费',
            type: 'research',
            description: '依托导师课题立项大创，拿官方经费购买实验材料/开发板，同步孵化专利与学术论文。',
            recommendedTargets: ['大创计划'],
          },
          {
            id: 'gen-s2-2',
            title: '备战9月「全国大学生数学建模竞赛（CUMCM）」与专业基础赛',
            type: 'competition',
            description: '暑期参加校内集训，冲刺教育部白名单高含金量国家奖，为保研综测奠定压舱石。',
            recommendedTargets: ['数模国赛（CUMCM）', '节能减排大赛', '全国3D大赛'],
          },
          {
            id: 'gen-s2-3',
            title: '学习文献检索与阅读（Web of Science / CNKI / Zotero）',
            type: 'skill',
            description: '精读本领域 30 篇高引论文，建立 Zotero 文献库，识别哪些顶级期刊支持非 OA 免版面费。',
          },
        ],
      },
      {
        grade: '大三 · 冲刺国奖与论文变现期',
        subtitle: '收割顶级综合 A 类赛事，完成首篇论文投稿',
        goal: '冲击国创赛/挑战杯国奖，投出 1 篇免版面费 SCI/EI 或核心论文',
        items: [
          {
            id: 'gen-s3-1',
            title: '整合大创+专利成果，冲刺「中国国际大学生创新大赛」与「挑战杯」',
            type: 'competition',
            description: '把前两年打磨的实验数据、原型样机与专利软著打包成王牌项目，冲击校级重点培育与国赛金银奖。',
            recommendedTargets: ['国创赛 / 互联网+', '大挑（课外学术科技）'],
          },
          {
            id: 'gen-s3-2',
            title: '选择免版面费 SCI / 钻石 OA / 国内核心期刊完成首篇论文投稿',
            type: 'research',
            description: '善用本站“仅看免版面费”筛选器，避开高价预警 OA 期刊，大三上学期尽早投稿确保夏令营前见刊或录用。',
          },
          {
            id: 'gen-s3-3',
            title: '参与本专业高水平国内/国际学术会议做 Poster 或口头报告',
            type: 'career',
            description: '低成本参加国内学会年会，锻炼英文/中文学术答辩表达，提前套磁心仪高校课题组导师。',
          },
        ],
      },
      {
        grade: '大四 · 成果收官与开源反哺期',
        subtitle: '夏令营/秋招降维收割，毕业设计冲优',
        goal: '顺利上岸理想名校研究生或头部企业核心研发岗',
        items: [
          {
            id: 'gen-s4-1',
            title: '将竞赛作品与科研代码整理为高颜值个人主页 / GitHub 作品集',
            type: 'career',
            description: '面试官最爱看可直接点击体验的在线 Demo、规范的 GitHub 仓库与清晰的指标量化对比。',
          },
          {
            id: 'gen-s4-2',
            title: '反哺开源社区与学弟学妹，传承项目成果',
            type: 'skill',
            description: '将自己的备赛经验、免费期刊投稿实测周期提交 PR 补充进 WenYuan Scholar，持续扩大个人学术影响力。',
          },
        ],
      },
    ],
  },

  textile: {
    majorId: 'textile',
    headline: '纺织工程 · 轻化染整 · 智能织物专项成长路线图',
    overview: '现代纺织早已突破“传统织布”，正高速向高性能纤维复合材料（碳纤维/芳纶）、智能可穿戴电子织物、绿色低碳染整与生物医用非织造材料演进！结合纺织行业顶赛与跨界白名单赛事，本科阶段就能走出超高含金量路线。',
    careerTracks: [
      {
        name: '高性能纤维与航空复材研发',
        focus: '三维编织预成型体 + 树脂基复材 + 力学仿真（对接航天/新能源/高端制造）',
        keyCompetitions: ['SAMPE 复材竞赛', '汇川杯纺织智能赛', '纺织之光创新赛'],
      },
      {
        name: '功能性面料 / 智能可穿戴 / 绿色染整',
        focus: '导电/储能织物、抗菌医用非织造、无水生态染整工艺（对接科研保研与龙头研发）',
        keyCompetitions: ['溢达杯创意大赛', '绿色染整竞赛', '全国非织造大赛'],
      },
      {
        name: '数字服装与品牌供应链创新',
        focus: 'CLO3D 虚拟样衣 + 针织组织创新 + 非遗纹样数字化（对接名企产品与品牌设计）',
        keyCompetitions: ['龙星杯针织大赛', '未来设计师 NCDA', '汉帛奖 / 真维斯杯'],
      },
    ],
    stages: [
      {
        grade: '大一 · 认知现代纺织与基础技能',
        subtitle: '打破专业刻板印象，拿下首批创意与数字建模奖',
        goal: '掌握纺织材料基础 + CAD/CLO3D/数据分析工具，首战入门赛事',
        items: [
          {
            id: 'tex-s1-1',
            title: '掌握核心软件：Origin 科研绘图 + AutoCAD / CLO3D / Python',
            type: 'skill',
            description: '用 Origin 画出 SCI 级别的应力-应变曲线和过滤效率图，用 CLO3D 做出逼真的虚拟面料动态渲染。',
          },
          {
            id: 'tex-s1-2',
            title: '参加「绿棉杯生态纺织」与「未来设计师 NCDA（白名单）」',
            type: 'competition',
            description: '大一即可用再生环保纱线小样或数字纺织纹样轻松上手，早早拿到教育部白名单奖状！',
            recommendedTargets: ['绿棉杯生态纺织', '未来设计师 NCDA', '全国3D大赛'],
          },
        ],
      },
      {
        grade: '大二 · 进实验室打样与行业核心赛',
        subtitle: '扎根纺纱/织造/非织造/染整实验室，出实物与检测数据',
        goal: '立项大创，斩获纺织行业权威竞赛全国奖项',
        items: [
          {
            id: 'tex-s2-1',
            title: '联系导师进实验室：选定电纺非织造 / 智能织物 / 绿色染整 / 复材方向',
            type: 'research',
            description: '学会操作静电纺丝机、电脑横机/小样织机、扫描电镜（SEM）、万能强力机与接触角测试仪。',
          },
          {
            id: 'tex-s2-2',
            title: '主攻「纺织之光」「全国纺织工训赛」「溢达杯」「全国非织造/绿色染整赛」',
            type: 'competition',
            description: '围绕真实实验表征数据（透气率、色牢度、过滤效率、导电传感灵敏度）打磨实物与申报书。',
            recommendedTargets: ['纺织之光创新赛', '全国纺织工训赛', '溢达杯创意大赛', '绿色染整竞赛', '全国非织造大赛'],
          },
        ],
      },
      {
        grade: '大三 · 跨学科降维打击与免费 SCI 投稿',
        subtitle: '纺织 × 材料 × 航空 × 自动化跨界冲国奖，发表一作免版面费论文',
        goal: '冲击 SAMPE / 汇川杯 / 挑战杯国奖 + 投出 TRJ / Cellulose / Fibers & Polymers',
        items: [
          {
            id: 'tex-s3-1',
            title: '跨院系组队冲刺「SAMPE 复材竞赛」「汇川杯纺织智能赛」与「国创赛/挑战杯」',
            type: 'competition',
            description: '例如：“无人机碳纤维三维编织复材”或“基于视觉 AI 的织物微疵点在线检测装备”，跨学科评审几乎无敌！',
            recommendedTargets: ['SAMPE 复材竞赛', '汇川杯纺织智能赛', '国创赛 / 互联网+', '节能减排大赛'],
          },
          {
            id: 'tex-s3-2',
            title: '首选免版面费 SCI（TRJ / Cellulose / Fibers & Polymers）或《纺织学报》',
            type: 'research',
            description: '选非 OA 模式 0 版面费发表高水平英文 SCI；国内保研可优先冲 EI 收录的《纺织学报》。',
            recommendedTargets: ['Textile Research Journal', 'Cellulose', 'Fibers and Polymers', '《纺织学报》'],
          },
        ],
      },
      {
        grade: '大四 · 学术会议发声与高端就业/深造',
        subtitle: '亮相中国纺织学术年会，直通名校（东华/天工/江南/浙理工等）或龙头研发',
        goal: '保研头部纺织/材料名校，或斩获新材料/运动功能品牌/复材科技名企 Offer',
        items: [
          {
            id: 'tex-s4-1',
            title: '参加「中国纺织学术年会」或「AUTEX / Fiber Society」做学术报告',
            type: 'career',
            description: '展示本科科研成果，直接结识目标深造高校的课题组教授与企业研发总监。',
          },
          {
            id: 'tex-s4-2',
            title: '精准投递高薪细分方向：新能源隔膜、碳纤维复材、安踏/耐克功能面料实验室',
            type: 'career',
            description: '跳出低端传统厂，用竞赛实物与论文敲开高端新材料、智能穿戴和国际头部运动品牌研发岗大门。',
          },
        ],
      },
    ],
  },

  cs: {
    majorId: 'cs',
    headline: '软件工程 · 计算机与 AI 专业进阶路线图',
    overview: '计算机与软件工程分为“硬核算法竞赛线”、“全栈工程开发/开源线”和“AI 科研发顶会线”。选对最匹配自己天赋的主线，大学四年足以攒下顶尖名校保研或大厂 SP Offer 的绝对筹码。',
    careerTracks: [
      {
        name: '算法竞赛与大厂后端/基础设施',
        focus: 'ICPC/CCPC 奖牌 + CCF CSP 350+ + 开源之夏（OSPP）底软 PR',
        keyCompetitions: ['ICPC 区域赛', 'CCPC 分站赛', 'CCF CSP 认证', '开源之夏 / 开放原子'],
      },
      {
        name: '全栈软件工程与企业项目落地',
        focus: '中国软件杯/服创大赛国一 + 高星 GitHub 开源全栈项目 + 暑期大厂实习',
        keyCompetitions: ['中国软件杯', '服创大赛', 'C4 计算机大赛系列', '计算机设计大赛（4C）'],
      },
      {
        name: '人工智能大模型与学术深造',
        focus: '顶会（CVPR/ICML/NeurIPS/ACL/ICSE）一作/共一 + Kaggle/BDCI 奖牌',
        keyCompetitions: ['CCF BDCI', 'AI 算法精英赛', '大挑（课外学术科技）'],
      },
    ],
    stages: [
      {
        grade: '大一 · 算法入门与工程基石',
        subtitle: '打牢数据结构与代码规范，首战拿白名单省一/国奖',
        goal: '刷满 300 题，拿下蓝桥杯 / 天梯赛，建立个人 GitHub 主页',
        items: [
          {
            id: 'cs-s1-1',
            title: '拿下首场个人白名单赛：「蓝桥杯」与「天梯赛（GPLT）」',
            type: 'competition',
            description: '倒逼自己在大一系统学完 C++/Python、STL、基础搜索与动态规划，收获第一张高性价比国奖。',
            recommendedTargets: ['蓝桥杯', '天梯赛（GPLT）'],
          },
          {
            id: 'cs-s1-2',
            title: '掌握 Linux + Git + Docker + React/TypeScript/Go 或 Java 现代开发栈',
            type: 'skill',
            description: '从大一开始把所有作业和小工具开源到 GitHub，养成写高质量 README 和规范 Commit 的习惯。',
          },
        ],
      },
      {
        grade: '大二 · 分流主攻：ACM 银牌 / 软工国赛 / 进组 AI',
        subtitle: '明确主战场，打造硬核工程作品或算法硬实力',
        goal: '冲击 ICPC/CCPC 区域赛、中国软件杯、服创大赛或开源之夏',
        items: [
          {
            id: 'cs-s2-1',
            title: '工程派必打：「中国软件杯」「服创大赛」「计算机设计大赛（4C）」',
            type: 'competition',
            description: '直面头部科技企业真实命题，做出可线上访问、性能压测完备的系统级软件，直接变身秋招王牌项目！',
            recommendedTargets: ['中国软件杯', '服创大赛', '计算机设计大赛（4C）', '华为 ICT 大赛'],
          },
          {
            id: 'cs-s2-2',
            title: '算法/安全派必打：「ICPC/CCPC」「CCF CSP 300+」「信安国赛 CISCN」',
            type: 'competition',
            description: '刷 Codeforces 冲击区域赛奖牌，同时考出高分 CCF CSP 锁定清北/中科院机试免试。',
            recommendedTargets: ['ICPC 区域赛', 'CCF CSP 认证', '信安国赛（CISCN）'],
          },
        ],
      },
      {
        grade: '大三 · 顶会论文 / 开源之夏 / 大厂实习',
        subtitle: '完成从“学生做题”到“顶级科研/工业界实战”的跃迁',
        goal: '投出 CCF-A 顶会或免版面费 SCI/JOSS，斩获 OSPP 或大厂暑期实习',
        items: [
          {
            id: 'cs-s3-1',
            title: '申请「开源之夏（OSPP）」或向顶流开源项目提交核心 PR',
            type: 'career',
            description: '既有万元奖金，又能在顶级开源导师指导下完成生产级架构代码贡献，简历含金量拉满。',
            recommendedTargets: ['开源之夏 / 开放原子'],
          },
          {
            id: 'cs-s3-2',
            title: '冲击零投稿费 CCF-A 顶会（CVPR/ICML/NeurIPS/ICSE/ACL）或钻石 OA 期刊 JOSS',
            type: 'research',
            description: '计算机顶会审稿全部免费！做开源科研工具还能直接免版面费发 JOSS 论文。',
            recommendedTargets: ['CVPR', 'ICSE', 'NeurIPS', 'JOSS'],
          },
        ],
      },
      {
        grade: '大四 · 保研夏令营 / 顶级秋招 Offer 收割',
        subtitle: '用“白名单国奖 + 顶会/开源 + 暑期实习”实现双向降维打击',
        goal: '锁定顶校直博/专硕或一线科技大厂核心研发岗',
        items: [
          {
            id: 'cs-s4-1',
            title: '打磨个人技术博客、开源主页与系统设计/八股面试体系',
            type: 'career',
            description: '把所有竞赛代码部署成线上可演示链接，面试现场屏幕共享演示效果远胜纸上谈兵。',
          },
        ],
      },
    ],
  },

  chem_mat: {
    majorId: 'chem_mat',
    headline: '材料科学与化学工程专项成长路线图',
    overview: '材料与化工是典型的“实验表征 + 流程仿真 + 高影响因子论文”驱动学科。本科生拿稳白名单王牌专业赛（化工设计/金相/化工实验），再借助传统订阅免版面费一区顶刊发论文，保研 C9/中科院成功率极高！',
    careerTracks: [
      {
        name: '新能源电池 / 半导体 / 高分子新材料科研深造',
        focus: '金相/高分子实验国奖 + 免版面费一区 SCI（CEJ / JMCA / ACS AMI）',
        keyCompetitions: ['全国金相大赛', '高分子实验大赛', '生科国赛（CULSC）'],
      },
      {
        name: '现代化工工艺设计与过程装备工程',
        focus: 'Aspen Plus + Plant3D 全套工业软件 + 化工设计国一（直通中石化/万华/巴斯夫）',
        keyCompetitions: ['化工设计大赛', '化工实验大赛', '过程装备创新赛'],
      },
      {
        name: '航空/新能源轻量化先进复合材料',
        focus: '碳纤维复材制备 + 力学/热处理微结构分析（对接航空与汽车轻量化）',
        keyCompetitions: ['SAMPE 复材竞赛', '材料热处理大赛', '节能减排大赛'],
      },
    ],
    stages: [
      {
        grade: '大一 · 实验安全与科研软件筑基',
        subtitle: '练就规范基础化学实验操作，建立科研制图能力',
        goal: '掌握 Origin/ChemDraw/CAD，了解基础表征仪器原理',
        items: [
          {
            id: 'cm-s1-1',
            title: '掌握材料化工核心工具：ChemDraw、Origin、Jade(XRD)、ImageJ',
            type: 'skill',
            description: '提前会画分子反应式、XRD 谱图与电镜粒径统计图，大二进导师课题组直接成为抢手主力！',
          },
          {
            id: 'cm-s1-2',
            title: '备战「化学实验创新设计大赛（科普/改进赛道）」或「大物实验」',
            type: 'competition',
            description: '大一即可从基础化学实验切入白名单赛场，积累规范的实验记录习惯。',
            recommendedTargets: ['微瑞杯化学实验', '大物实验 / 数学竞赛'],
          },
        ],
      },
      {
        grade: '大二 · 专业实操顶赛与大创进组',
        subtitle: '主攻金相/化工实验/高分子实操顶赛，开启真实科研课题',
        goal: '拿稳白名单专业技能国奖，确立大创实验课题',
        items: [
          {
            id: 'cm-s2-1',
            title: '材料派必打「全国金相大赛 / 高分子实验大赛」；化工派必打「化工实验大赛」',
            type: 'competition',
            description: '大二学完材料科学基础/化工原理趁热打铁，实操类国奖投入产出比极高！',
            recommendedTargets: ['全国金相大赛', '化工实验大赛', '高分子实验大赛'],
          },
          {
            id: 'cm-s2-2',
            title: '申报「国家级大创」并同步准备「全国大学生生命科学竞赛（医用材料）」',
            type: 'research',
            description: '生物医用材料/水凝胶/抗菌纳米纤维方向可一题多用，实验记录同步转化为论文初稿。',
            recommendedTargets: ['大创计划', '生科国赛（CULSC）'],
          },
        ],
      },
      {
        grade: '大三 · 化工设计/复材国赛 + 免版面费顶刊冲刺',
        subtitle: '攻克硬核团队工程大作，避坑高价 OA 投出高区免费 SCI',
        goal: '拿下化工设计/热处理/SAMPE 国奖 + 发表 1 篇免版面费 SCI',
        items: [
          {
            id: 'cm-s3-1',
            title: '化工王牌「全国大学生化工设计竞赛」/ 材料王牌「材料热处理 / SAMPE」',
            type: 'competition',
            description: '吃透 Aspen Plus 工艺模拟或复材铺层加载，这是化工/材料保研面试与名企校招最硬的工程履历！',
            recommendedTargets: ['化工设计大赛', '材料热处理大赛', 'SAMPE 复材竞赛', '化工安全设计赛'],
          },
          {
            id: 'cm-s3-2',
            title: '精选免版面费 SCI（CEJ / JMCA / ACS AMI / 钻石OA BJNANO）投稿',
            type: 'research',
            description: '坚决避开收费超 2 万元的纯 OA 陷阱，优先选择传统订阅免费的一区二区或德国公益钻石 OA 刊！',
            recommendedTargets: ['Chemical Engineering Journal', 'JMCA', 'Beilstein J. Nanotech.'],
          },
        ],
      },
      {
        grade: '大四 · 学术大会展示与名校/头部新材料上岸',
        subtitle: '亮相中国材料大会/化工学会年会，直通科研院所与龙头研发',
        goal: '成功保研中科院/顶校或入职宁德时代/比亚迪/万华/巴斯夫等研发中心',
        items: [
          {
            id: 'cm-s4-1',
            title: '参加「中国材料大会（CMC）」或「中国化工学会年会」做墙报展示',
            type: 'career',
            description: '提交 500 字摘要即可低成本参会，近距离与目标院校课题组交流拿夏令营意向。',
          },
        ],
      },
    ],
  },

  aero: {
    majorId: 'aero',
    headline: '飞行器设计与航空航天专项成长路线图',
    overview: '飞行器设计是一门高度集成的“总体 × 气动 × 结构 × 力学 × 飞控”系统工程。以周培源力学竞赛和 CATIA/CFD 仿真筑牢理论根基，以 CADC/CUADC/AIAA DBF 真机飞行铸就工程硬实力，直通航空航天顶尖院所与低空经济前沿！',
    careerTracks: [
      {
        name: '航空航天院所总体/气动/结构设计',
        focus: '周培源力学国奖 + CADC/CUADC 真机设计报告 + AST/航空学报论文',
        keyCompetitions: ['CADC 科研类航模赛', '周培源力学竞赛', 'CUADC 飞行器创新赛'],
      },
      {
        name: '低空经济 eVTOL 与智能无人机研发',
        focus: 'PX4/ROS2 自主飞控 + 机载 SLAM 视觉导航 + 无人机/IARC 顶赛',
        keyCompetitions: ['全国无人机创新赛', 'IARC 空中机器人', '未来飞行器创新大赛'],
      },
      {
        name: '航空轻量化复合材料与结构力学',
        focus: '碳纤维机翼结构设计 + ANSYS/Abaqus 拓扑优化 + SAMPE 国际复材赛',
        keyCompetitions: ['SAMPE 复材竞赛', '航空结构仿真赛', '工创赛·飞行器仿真'],
      },
    ],
    stages: [
      {
        grade: '大一 · 力学建模与航模入门',
        subtitle: '加入学校航模队/无人机实验室，拿下三维建模基础赛',
        goal: '熟练使用 CATIA/SolidWorks 与 XFLR5，完成首架入门级固定翼/多旋翼组装试飞',
        items: [
          {
            id: 'aero-s1-1',
            title: '掌握核心工程软件：CATIA 曲面建模、XFLR5 翼型分析、MATLAB/Simulink',
            type: 'skill',
            description: '航空院所和高校课题组几乎标配 CATIA 与 MATLAB/Simulink，大一打牢建模与仿真基础受益终身。',
          },
          {
            id: 'aero-s1-2',
            title: '加入本校航模协会/科创队，首战「全国成图大赛（白名单）」',
            type: 'competition',
            description: '大一即可用工程制图与三维建模拿下一张教育部白名单国家 A 类奖，同时在航模队学习气动布局与制作工艺。',
            recommendedTargets: ['全国成图大赛', '航空结构仿真赛'],
          },
        ],
      },
      {
        grade: '大二 · 力学硬核决战与虚拟仿真国赛',
        subtitle: '2027 奇数年大年！全力冲击周培源力学与工创飞行器仿真',
        goal: '拿下教育部白名单 A 类力学/仿真国奖，掌握 CFD 与有限元分析',
        items: [
          {
            id: 'aero-s2-1',
            title: '冲刺 2027 奇数年大年：「周培源全国大学生力学竞赛」与「工创赛·飞行器仿真」',
            type: 'competition',
            description: '两项均为教育部 84 项白名单 A 类硬核赛事，对北航/西工大/南航/哈工大保研具有极强说服力！',
            recommendedTargets: ['周培源力学竞赛', '工创赛·飞行器仿真'],
          },
          {
            id: 'aero-s2-2',
            title: '进阶掌握 ANSYS Fluent (CFD) / Abaqus 复材仿真或 PX4/ROS2 飞控开发',
            type: 'skill',
            description: '根据兴趣分流：偏总体气动深钻 CFD，偏结构深钻碳纤维复材仿真，偏飞控深钻 ROS2/PX4。',
          },
        ],
      },
      {
        grade: '大三 · 真机外场巅峰对决与国际赛/顶刊',
        subtitle: '带队造出真机冲向蓝天，发表航空航天免版面费一区 SCI',
        goal: '冲刺 CADC / CUADC / AIAA DBF 大奖，投出 AST / Acta Astronautica / 航空学报',
        items: [
          {
            id: 'aero-s3-1',
            title: '主力担当出征「CADC」「CUADC」「SAMPE 复材机翼」或「AIAA DBF」',
            type: 'competition',
            description: '完整经历总体权衡、CFD 气动校核、碳纤机身铺层制作、外场试飞调参到最终飞行竞技全流程！',
            recommendedTargets: ['CADC 科研类航模赛', 'CUADC 飞行器创新赛', 'SAMPE 复材竞赛', 'AIAA DBF 国际赛'],
          },
          {
            id: 'aero-s3-2',
            title: '将仿真优化或飞控算法整理投递免版面费顶刊（AST / AIAA Journal / 航空学报）',
            type: 'research',
            description: 'Aerospace Science and Technology 选择传统订阅模式 0 版面费且稳居中科院一区 Top！',
            recommendedTargets: ['Aerospace Science and Technology', 'Acta Astronautica', '《航空学报》'],
          },
        ],
      },
      {
        grade: '大四 · 国际论坛发声与航空航天圆梦',
        subtitle: '冲击未来飞行器创新大赛与 AIAA 论坛，锁定顶尖院所/低空名企',
        goal: '保研顶校航天航空学院，或入职航空工业/航天科技/中国商飞/大疆/头部 eVTOL 企业',
        items: [
          {
            id: 'aero-s4-1',
            title: '投稿「AIAA SciTech / AVIATION」或参与「研究生未来飞行器创新大赛」',
            type: 'career',
            description: 'AIAA 会议免额外版面费且 EI 稳定检索，直接对标行业最前沿 eVTOL 与空天工程命题。',
          },
        ],
      },
    ],
  },

  ee_me: {
    majorId: 'ee_me',
    headline: '电子信息与机械自动化专项成长路线图',
    overview: '软硬兼修、机光电气融合是新时代工科最稀缺的复合竞争力！从大一画好第一块 PCB / 三维装配图起步，一路通关电赛、智能车、RoboMaster、集创赛与机械创新大赛，保研与大厂硬件/机器人高薪 Offer 双丰收！',
    careerTracks: [
      {
        name: '嵌入式 / 芯片 IC / 硬件电路开发',
        focus: '电赛国一 + 集创赛/嵌入式大赛 + PCB/FPGA/Linux 驱动实战',
        keyCompetitions: ['电赛（NUEDC）', '集创赛（CICC）', '嵌入式大赛', '大唐杯（5G/通信）'],
      },
      {
        name: '机器人 / 具身智能 / 自动驾驶控制',
        focus: 'RoboMaster/智能车/RoboCup + ROS2/C++/SLAM/控制算法 + ICRA/IROS 顶会',
        keyCompetitions: ['RoboMaster / RoboCon', '智能车竞赛', 'RoboCup 中国赛', '智能机器人创意赛'],
      },
      {
        name: '精密机械设计与工业智能制造',
        focus: '全国机械创新赛 + 全国工创赛 + 西门子杯 PLC/数字孪生 + 成图大赛',
        keyCompetitions: ['全国机械创新赛', '全国工创赛', '西门子杯智造赛', '全国成图大赛'],
      },
    ],
    stages: [
      {
        grade: '大一 · 硬件/制图启蒙与加入核心战队',
        subtitle: '点亮第一颗 LED、画出第一套装配体，早进 RM/电赛/智能车基地',
        goal: '掌握 STM32 / 立创 EDA / SolidWorks，拿稳大一入门白名单奖',
        items: [
          {
            id: 'eeme-s1-1',
            title: '掌握核心硬技能：嘉立创 EDA 画 PCB + STM32 单片机 / SolidWorks 建模',
            type: 'skill',
            description: '自己亲手打板焊接一块能跑通串口、PWM 和传感器驱动的核心板，胜过看十本教材。',
          },
          {
            id: 'eeme-s1-2',
            title: '机械方向冲「全国成图大赛」；电子方向冲「蓝桥杯电子组 / 睿抗 RAICOM」',
            type: 'competition',
            description: '大一拿一张白名单国家级奖项，同时趁早申请加入学校 RoboMaster、智能车或电赛实验室。',
            recommendedTargets: ['全国成图大赛', '蓝桥杯', '睿抗 RAICOM'],
          },
        ],
      },
      {
        grade: '大二 · 白名单实战黄金爆发期',
        subtitle: '免费领官方开发板做项目，真刀真枪上机器人与工创赛场',
        goal: '收割 2-3 项教育部白名单国家 A/B 类硬核工程奖项',
        items: [
          {
            id: 'eeme-s2-1',
            title: '免费拿板子打「嵌入式大赛」，同步备战「智能车」「西门子杯」「全国工创赛」',
            type: 'competition',
            description: '2027 年恰逢奇数年工创赛与光电创意赛年，软硬件结合做完整实物演示极易斩获国奖！',
            recommendedTargets: ['嵌入式大赛', '智能车竞赛', '西门子杯智造赛', '全国工创赛', '全国光电设计赛'],
          },
          {
            id: 'eeme-s2-2',
            title: '进阶 Linux 嵌入式 / FPGA Verilog / ROS2 机器人操作系统 / PLC 博途',
            type: 'skill',
            description: '摆脱只会裸机调库的初级阶段，深入 RTOS、CAN 总线、控制算法与工业仿真。',
          },
        ],
      },
      {
        grade: '大三 · 巅峰决战电赛/RM/集创赛 + 成果转论文',
        subtitle: '决战专业天花板赛事，将硬件算法转化为免费顶刊/顶会论文',
        goal: '冲击电赛国赛/集创赛/RoboMaster/机械创新赛国一 + 发免版面费 SCI/EI',
        items: [
          {
            id: 'eeme-s3-1',
            title: '电子冲「2027 电赛国赛 / 集创赛」；机器人冲「RoboMaster」；机械立项「机械创新赛」',
            type: 'competition',
            description: '这些顶赛的国一/省一几乎是全国电子机械自动化保研与华为/大疆/比亚迪/大厂芯片岗的免检金牌！',
            recommendedTargets: ['电赛（NUEDC）', '集创赛（CICC）', 'RoboMaster / RoboCon', '全国机械创新赛'],
          },
          {
            id: 'eeme-s3-2',
            title: '把竞赛硬件创新或控制算法整理投递「IEEE IECON / 中国自动化大会 / MSSP / MMT」',
            type: 'research',
            description: 'MSSP、MMT、IEEE TIE 传统订阅均 0 版面费；偏机器人算法可直接冲零投稿费顶会 ICRA / IROS！',
            recommendedTargets: ['MSSP', 'Mechanism and Machine Theory', 'ICRA', 'IEEE IECON'],
          },
        ],
      },
      {
        grade: '大四 · 简历作品集与顶尖深造/高薪收割',
        subtitle: '用可演示硬件 Demo、PCB 图纸、开源代码与国奖横扫面试',
        goal: '保研顶校电子/自动化/机械学院，或直通芯片、机器人、新能源车企核心岗',
        items: [
          {
            id: 'eeme-s4-1',
            title: '制作硬件/机械作品集视频与技术复盘文档（含原理图、波形测试与开源仓库）',
            type: 'career',
            description: '硬件与机器人面试最看重真实调试踩坑复盘能力，把示波器波形与机械仿真动图放进作品集极具杀伤力。',
          },
        ],
      },
    ],
  },
};
