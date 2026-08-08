---
feature: budget-planner
status: delivered
updated: 2026-08-08
branch: main
commits:
---

# 预算规划系统 (Budget Planner)

## Report

**What was built** — 一个基于 Vite + Vue 3 的纯浏览器端预算规划系统，包含5个步骤的交互流程：设置入账、设置标题、设置开销、预览、导出 PDF。用户可管理两级类目开销，支持日/月/年三种计算方式自动换算月均，实时显示剩余额度和超支预警，最终通过浏览器打印功能导出为 PDF。

**Verification** — `npm run build` 通过，0 错误。`npm run dev` 启动正常，可通过 http://localhost:5173 访问。

**Journey log** —
- 用户在步骤划分上从初始的 3 步细化到 5 步（将标题单独作为一个步骤，将条目设置与金额设置合并）。
- 叶子类目（一级无二级条目）的处理方式经过多轮确认：金额全放在二级上，无二级时自动以同名二级承载金额，预览时合并单元格。
- 小计（subtotal）的设计回归传统：小计是跟在月均列后的独立列，用于显示一级类目的月均总额，而非周期总额。
- 入账按月度填写，月均列和小计列在入账/结余行合并显示。

## [S1] Problem

用户需要一个浏览器端的预算规划系统，支持：
- 设置月度入账金额和预算周期月份数
- 两级类目（一级/二级）的开销管理
- 日/月/年三种计算方式自动换算月均
- 实时剩余额度计算和超支预警
- 自定义标题（年份/期数/版本/日期）
- 输出为可打印PDF

## [S2] Design

### 技术方案

- **构建工具**: Vite 6.4
- **前端框架**: Vue 3.5 (Composition API, SFC)
- **PDF导出**: 浏览器 `window.print()` + `@media print` 打印样式
- **字体**: 仿宋 (FangSong)
- **环境**: 浏览器 + 本地 Node.js 构建

### 步骤流程

共5个步骤，通过步骤切换导航：

1. **设置入账** — 输入月度入账金额、预算周期月份数（默认8）
2. **设置标题** — 输入年份、期数、版本、日期
3. **设置开销** — 添加/编辑/删除一级和二级条目，填入金额及计算方式
4. **预览** — 完整展示预算表格（打印样式）
5. **导出PDF** — 触发 `window.print()`

### 数据模型

```
BudgetState
├── monthlyIncome: number        // 月入账金额
├── monthsPerYear: number        // 周期月份数 (default 8)
├── title: { year, period, version, date }
└── categories: Category[]
      ├── id, name
      ├── leafAmount, leafCalcType  // 叶子类目时使用
      └── items: ExpenseItem[]
            ├── id, name
            ├── calcType: 'daily'|'monthly'|'yearly'
            └── amount: number
```

### 计算规则

```
二级条目月均 = 
  calcType === 'daily'   → amount × 30
  calcType === 'monthly' → amount
  calcType === 'yearly'  → amount / monthsPerYear

一级类目小计 = sum(所有二级条目月均)

总月开销 = sum(所有一级类目小计)

结余月额 = monthlyIncome - 总月开销

超支预警：总月开销 > monthlyIncome 时显示红色警告
```

### 预算表格结构

4列：条目 | 二级 | 月均 | 小计

| 行 | 条目 | 二级 | 月均 | 小计 |
|---|---|---|---|---|
| 入账 | colspan=2 "入账" | colspan=2 ￥月入账 |
| 一级(含二级) | rowspan=N 一级名 | 二级1 | ￥月均1 | rowspan=N ￥小计 |
| | (span) | 二级2 | ￥月均2 | (span) |
| 一级(叶子) | colspan=2 "一级名" | ￥月均 | ￥月均 |
| 结余 | colspan=2 "结余" | colspan=2 ￥结余月额 |

- 表格首行加粗，一级类目行加粗
- 金额加￥符号
- 字体：仿宋

### 标题

- 显示在预算表格右下角，靠右对齐
- 斜体、字号略小 (12px)
- 格式："2026年Ⅱ期预算第1版 2026-2-1"

### 叶子一级类目处理

当一级类目没有子条目时 → 显示为叶子类目，允许直接输入金额
- 在预览/打印时，「条目」和「二级」两列合并（colspan=2）
- 若金额为零，不在预览表中显示

### 超支提示

- 在设置开销步骤中实时显示剩余额度
- 超支时余额区域变红色 + 显示警告文字
- 剩余额度自动填入结余条目

## [S3] Out of Scope

- 数据库持久化（数据仅存在于浏览器会话中）
- 多用户/权限系统
- 导入导出Excel/CSV
- 图表/可视化分析
- 响应式移动端适配

## Tasks

- [x] T1: 搭建 Vite + Vue 3 项目脚手架 — acceptance: `npm run build` 通过
- [x] T2: 实现 Step1 设置入账 + Step2 设置标题 — acceptance: 输入后状态更新，可切换步骤
- [x] T3: 实现 Step3 设置开销（含叶子类目支持） — acceptance: 可完整管理两级类目，超支时显示警告
- [x] T4: 实现 Step4 预览（完整表格 + 行合并/字体/加粗/￥符号） — acceptance: 表格结构和样式符合设计
- [x] T5: 实现 Step5 导出PDF（含打印样式优化） — acceptance: 打印预览显示完整表格
- [x] T6: 实现步骤导航条和全局状态管理 — acceptance: 5步骤可顺序切换，状态全局同步