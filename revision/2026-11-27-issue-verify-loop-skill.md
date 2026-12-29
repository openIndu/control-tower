---
date: 2026-11-27
slug: issue-verify-loop-skill
type: feature
related_spec: 015-issue-verify-loop
author: control-tower (Claude)
pr: openIndu/control-tower#122
---

# /issue-verify-loop — 收集 → 逐 issue 开发 → 跨会话复检的轻量循环

## 变更摘要

按 spec/015 新增 `/issue-verify-loop <openIndu/repo>`：把组织最高频的三段
（收集 / 开发 / 复检）串成一条命令——复用 PR #20 收集引擎（`collect-org-issues.mjs
--repo`，带完整性旗标）→ 每个选中 issue 以轻量模式开发（从 origin/main 起
分支、红绿测试先行、本地门禁含测试数对账）→ 每个修复派发 `/session-verify`
（独立性契约归该 skill，本循环只做编排与中继）→ 每个 issue 交付 PR + 复检
回执，批量收尾给逐 issue 状态汇总（merged / awaiting review / rework），绝不
"all done" 一笔带过。轻量边界显式：无 lease / checkpoint（重型 = `/dev_issue`）。
版本 5.55.0 → 5.56.0。

## 涉及文件

| 文件                                                               | 改动类型 | 说明                                     |
| ------------------------------------------------------------------ | -------- | ---------------------------------------- |
| `plugins/openindu-control-tower/skills/issue-verify-loop/SKILL.md` | 新增     | 编排 skill：选择、批上限、回执、状态汇总 |
| `spec/015-issue-verify-loop.md`                                    | 新增     | 设计规格                                 |
| `reference/manifest.yaml` + 四份命令清单 + Codex 元数据            | 修改     | 注册（27 skills 时点）                   |
| 三份 manifest                                                      | 修改     | 版本 5.56.0                              |

## 触发原因

2026-11-23/24 的 openindu-website 七 issue 批次（intake → merged → verified →
released）证明这条链靠人肉记忆衔接，顺序、派发纪律、回执格式每次都要重新想；
需要一条命令固化。刻意不扩展 /dev_issue 的重型租约/检查点机制（spec/015 论证
了其契约与同会话轻量循环不匹配）。

## 影响评估

| 影响范围               | 说明                                   |
| ---------------------- | -------------------------------------- |
| 哪些 repo agent 受影响 | 无 agent 变更                          |
| 是否需要下游同步       | 否——版本号门控                         |
| 回滚方法               | revert PR #122（纯增量，无新引擎代码） |

## 验证记录

- [x] 收集复用 PR #20 引擎（无重复采集代码）；复检委托 /session-verify（无重复
      派发逻辑）——边界由 skill 文档断言
- [x] 本记录为 2026-12-29 台账回填（原 PR 未记 revision，审计发现后补）
