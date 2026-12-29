---
date: 2026-12-29
slug: content-hygiene
type: fix
related_spec: —
author: control-tower (Claude)
pr: openIndu/control-tower#126
---

# 内容卫生：修复已分发的腐化与文档漂移

## 变更摘要

三路 agent 审计（skills / agents / workflow-docs）发现并修复已随 v5.58.0 分发的
内容缺陷与文档漂移：① skills/design 与 skills/issue-pipeline 中 `→` 箭头被
Windows codepage 事故腐化为字面 `?`（PR #116 引入）；② 两份插件 manifest 的
mojibake（作者 "openIndu 绀惧尯" → "openIndu 社区"；marketplace 描述整句 GBK
误解复原）——下游 `/plugin install` 直接可见；③ 陈旧计数 "25 skills" ×4 与
evals README "20 cases" → 实际 28 / 27；④ README_ZH 与插件 README 的 3 列行
混入 2 列命令表（GitHub 渲染丢弃 /session-verify、/issue-verify-loop 描述）；
⑤ 两份 README 目录树因 #122 冲突解决错位而断裂；⑥ `.prettierignore` 补
`!plugins/…/skills/build/` 例外（对齐 .gitignore）——/build skill 此前被
静默排除出格式检查，顺手格式化。版本 5.58.0 → 5.59.0。

## 涉及文件

| 文件                                                                                      | 改动类型 | 说明                 |
| ----------------------------------------------------------------------------------------- | -------- | -------------------- |
| `skills/design/SKILL.md`、`skills/issue-pipeline/SKILL.md`                                | 修改     | 箭头腐化修复         |
| `plugins/…/.claude-plugin/plugin.json`、`.claude-plugin/marketplace.json`                 | 修改     | mojibake 修复 + 版本 |
| `AGENTS.md`、`README.md`、`README_ZH.md`、插件 README、`manifest.yaml` 注释、evals README | 修改     | 计数 / 表格 / 目录树 |
| `.prettierignore`、`skills/build/SKILL.md`                                                | 修改     | 格式检查盲区修复     |

## 触发原因

对仓库 skill / agent / workflow 的综合评审（三个并行评审 agent）发现两类已分发
腐化（字符编码事故）与一簇文档漂移；根因（数字声明不在 CI 对账、编码卫生无
门禁）由后续 PR 加门禁。

## 影响评估

| 影响范围               | 说明                              |
| ---------------------- | --------------------------------- |
| 哪些 repo agent 受影响 | 无 agent 变更                     |
| 是否需要下游同步       | 否——版本号门控（5.59.0）          |
| 回滚方法               | revert PR #126（纯文本/格式修复） |

## 验证记录

- [x] prettier --check（含新纳入的 /build skill）、check-workflow-docs、
      check-version-bump、check-roster、claude plugin validate --strict 全绿
- [x] JSON 可解析性（plugin / marketplace / route）逐份验证
- [x] 本记录为 2026-12-29 台账回填（原 PR 未记 revision，审计发现后补）
