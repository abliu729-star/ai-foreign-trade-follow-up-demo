# AI 外贸跟单工作流 Demo / AI Foreign Trade Follow-up Workflow Demo

一个面向外贸跟单岗位的个人作品，用于展示结果导向、英文沟通、AI 工具使用、客户需求整理、订单跟进和复购跟进能力。

**Live Demo:** [https://abliu729-star.github.io/ai-foreign-trade-follow-up-demo/](https://abliu729-star.github.io/ai-foreign-trade-follow-up-demo/)

> 项目不接入真实后端和真实 AI API，所有客户、订单、产品和跟进数据均为虚构 mock 数据，不包含真实公司、真实客户或个人隐私信息。

## 项目预览

![项目首页预览](docs/preview-home.png)

![AI 英文邮件跟进预览](docs/preview-follow-up-email.png)

## 项目定位

这个 Demo 不是为了展示复杂前端技术，而是为了模拟外贸跟单岗位中的真实工作流：如何接住客户询盘、整理需求、跟进报价、确认样品、记录订单状态，并在合适时间推动复购。

项目整体采用中英结合表达，中文说明便于面试官快速理解项目价值，英文邮件和业务字段用于展示外贸场景下的英文应用能力。

## 核心功能

- 数据看板 Dashboard：模拟累计询盘、已报价客户、样品需求、潜在订单、跟进完成率和平均响应时间。
- 产品资料整理 Product Brief：整理规格、材质、MOQ、样品周期、大货周期、FOB 价格区间、定制 Logo 和核心卖点。
- 客户询盘跟进表 Inquiry Tracking Table：记录客户来源、意向产品、数量、需求、当前状态、下一步动作、Deadline 和优先级，并支持选择客户查看详情。
- 跟进管道 Follow-up Pipeline：用 Kanban 方式展示客户从 New Inquiry 到 Potential Reorder 的推进阶段。
- AI 英文邮件助手 AI Email Assistant：根据客户状态自动匹配邮件场景，模拟生成 First Reply to Inquiry、Quotation Follow-up、Sample Confirmation、Production Update 和 Reorder Reminder 等英文商务邮件。
- 跟进记录 Follow-up Log：点击 Mark as Followed 后临时记录跟进动作，模拟“生成邮件、更新下一步动作、同步看板和 Dashboard”的轻量闭环。
- 外贸跟单 Prompt 库 AI Prompt Library：整理英文邮件润色、客户需求总结、产品卖点提炼、报价跟进、客户异议处理和复购提醒等 Prompt。
- 结果导向工作方式 Result-Oriented Work Notes：总结外贸跟单中围绕客户转化和订单推进的工作方法。

## 交互闭环

本项目不只是静态展示页，还实现了一个轻量的前端跟单闭环：

```text
选择客户 -> 查看客户需求 -> 生成英文跟进邮件 -> 复制邮件 -> 标记为已跟进 -> 客户状态变化 -> Dashboard 数据同步变化 -> 写入 Follow-up Log
```

这个流程用于体现外贸跟单工作中的核心意识：每个客户都有当前状态、下一步动作和截止时间，跟进不是被动记录，而是持续推动询盘向订单转化。

## 技术栈

- Vite
- React
- TypeScript
- CSS
- 本地 mock 数据
- GitHub Pages

## 如何运行

安装依赖：

```bash
npm install
```

启动开发环境：

```bash
npm run dev
```

构建生产版本：

```bash
npm run build
```

启动后在浏览器中打开终端显示的本地地址，通常是：

```bash
http://localhost:5173
```

## 项目亮点｜Resume Highlights

以下内容总结了本项目体现的岗位能力，可作为简历项目经历的参考。

**AI 外贸跟单工作流 Demo｜个人作品**

- 使用 React + TypeScript 搭建外贸跟单模拟工作流，覆盖客户询盘、需求整理、报价跟进、样品沟通、订单状态记录和复购提醒等环节。
- 设计 AI Email Assistant 模块，模拟使用 AI 工具生成英文询盘回复、报价跟进、样品确认、生产进度更新和复购提醒邮件，展示英文沟通与 AI 辅助写作能力。
- 使用 mock 数据构建客户跟进表、订单管道和数据看板，记录客户状态、优先级、Deadline 和下一步动作，体现结果导向、信息归档、快速反馈和询盘转化意识。
- 增加可交互跟单闭环，支持选择客户、自动生成英文跟进邮件、复制邮件、标记已跟进、更新客户状态和写入 Follow-up Log。
