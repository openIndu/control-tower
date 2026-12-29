---
date: 2026-11-27
slug: session-verify-skill
type: feature
related_spec: 014-cross-session-verification
author: control-tower (Claude)
pr: openIndu/control-tower#121
---

# /session-verify — 跨会话独立复检派发

## 变更摘要

按 spec/014 新增 `/session-verify`：对已完成的开发变更派发独立跨会话复检——
优先派 peer 会话（reviewer agent 兜底），从父提交起红绿重推（worktree 隔离）、
四镜正确性、范围对账、验收覆盖；结论**有否决权但不替代人工审批**（spec/013
边界），发现按三分类路由（阻塞缺陷 / 范围漂移 / 提升建议）。版本
5.54.0 → 5.55.0。

## 涉及文件

| 文件                                                            | 改动类型 | 说明                                                   |
| --------------------------------------------------------------- | -------- | ------------------------------------------------------ |
| `plugins/openindu-control-tower/skills/session-verify/SKILL.md` | 新增     | 派发 skill：简报模板、独立性规则、发现路由、三分类记录 |
| `spec/014-cross-session-verification.md`                        | 新增     | 设计规格                                               |
| `reference/manifest.yaml` + 四份命令清单 + Codex 元数据         | 修改     | 注册（26 skills 时点）                                 |
| 三份 manifest                                                   | 修改     | 版本 5.55.0                                            |

## 触发原因

单会话"自己写自己验"的可信度不足（红绿复推、范围对账在同一上下文里容易自我
确认）；需要独立第二双眼睛且保留人工门禁（RULE 5.2 / spec/013）。

## 影响评估

| 影响范围               | 说明                                    |
| ---------------------- | --------------------------------------- |
| 哪些 repo agent 受影响 | reviewer agent 获得兜底角色；其余无变更 |
| 是否需要下游同步       | 否——版本号门控                          |
| 回滚方法               | revert PR #121（纯增量）                |

## 验证记录

- [x] 实战验证：openindu-website 2026-11-23/24 批次（PR #313/#319）由 peer 会话
      在合并前独立复检（worktree 红绿重推 + 全语料走查）
- [x] 本记录为 2026-12-29 台账回填（原 PR 未记 revision，审计发现后补）
