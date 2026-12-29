# 🤝 开源共建指南（CONTRIBUTING）

欢迎参与 **文源科技 · 学术与竞赛开源导航（WenYuan Scholar）**！本项目的核心设计原则是 **“数据与视图 100% 解耦”**，无论你来自哪个学院或专业，都可以在 3 分钟内为你的专业新增或更新数据。

## 方式一：页面内置可视化生成器（最简单）

1. 打开网站，点击顶部导航栏 **「开源共建」** 按钮。
2. 选择要添加的类型（学科竞赛 / 免费期刊 / 学术会议），填写表单。
3. 点击 **「一键复制」** 获取符合 TypeScript 类型规范的 JSON 对象。
4. 将其粘贴到对应的 `src/data/...` 文件末尾并提交 Pull Request！

## 方式二：新增一个全新专业频道

假设你要新增 **土木工程（`civil`）** 专业：

1. 在 `src/types/academic.ts` 的 `MajorId` 联合类型中加入 `'civil'`。
2. 在 `src/data/majors.ts` 的 `MAJORS` 数组中追加土木工程的专业简介与职业方向。
3. 在 `src/data/competitions/civil.ts` 新建该专业的竞赛清单，并在 `src/data/competitions/index.ts` 中聚合导出。
4. （可选）在 `src/data/journals.ts`、`src/data/conferences.ts` 和 `src/data/roadmaps.ts` 中补充该专业的免版面费期刊、会议与成长路线图。
5. 运行 `npm test && npm run build` 确保数据完整性测试全部通过后提交 PR！

## 数据核验规范

- 所有赛事、期刊与会议必须提供真实的官方 `https://` 或 `http://` 链接。
- 期刊必须如实填写 `feeType`、`isFree` 与 `apcNote`，严禁将收费 OA 误标为免版面费。
- `id` 保持全局唯一，建议使用 `<专业前缀>-<简写>` 格式。
