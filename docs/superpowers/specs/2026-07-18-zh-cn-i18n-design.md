# 固定中文版（zh-CN）设计

**分支:** `feature/zh-cn-i18n`  
**日期:** 2026-07-18

## 目标

在独立分支上交付**固定中文**的 Beekeeper Studio 桌面应用：不提供语言切换；尽量全量汉化用户可见文案；分批落地。

## 决策摘要

| 项 | 选择 |
|----|------|
| 形态 | 仅中文版（无语言切换） |
| 覆盖 | 尽量全量，分批 |
| 技术 | vue-i18n（Vue 2 兼容版）+ 固定 `zh-CN` |
| 术语 | 品牌与技术名保留英文（Beekeeper Studio、SQL、PostgreSQL、SSH、plugin 等） |
| Copy | 中性陈述，不用「我们」等第一人称复数 |

## 架构

1. **字典:** `apps/studio/src/locales/zh-CN.json`（可按模块拆分后合并/引用）
2. **共享翻译函数:** `apps/studio/src/common/i18n/` — main 与 renderer 共用 JSON 查找（main 不用 Vue 实例）
3. **Renderer:** 安装 `vue-i18n@8`，`locale`/`fallbackLocale` 固定 `zh-CN`；模板 `$t`，脚本 `i18n.t` / `this.$t`
4. **Main 菜单:** `MenuBuilder` / `MenuItems` 通过共享 `t()` 取中文 label
5. **不做:** 设置页语言选项、跟随系统 locale、英文 locale 包、文档站 MkDocs 汉化

## 分批顺序

1. 框架接入 + 应用菜单栏  
2. 连接页 / 连接侧栏  
3. 主界面侧栏、Tab、查询编辑器常用操作  
4. 设置、对话框、通知、空状态  
5. 其余组件扫尾  

## Key 约定

- 英文语义路径：`menu.file`、`menu.edit.undo`、`connection.connect`
- 插值：`{name}` 等 vue-i18n 风格（main 侧做同等替换）

## 非目标（本期）

- 多语言切换或跟随系统语言  
- 文档站 i18n  
- 与汉化无关的功能改动（除已存在的本地修复可保留在分支）
