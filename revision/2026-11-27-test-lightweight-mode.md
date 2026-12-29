---
date: 2026-11-27
slug: test-lightweight-mode
type: feature
related_spec: —
author: control-tower (Claude)
pr: openIndu/control-tower#120
---

# /test 轻量模式 — /test &lt;project&gt; 起本地栈、owner 手测、提单

## 变更摘要

为 `/test` 增加第二种调用模式：`/test <project>`（无 task id）运行该项目已验证的
本地测试栈，把会话交给 owner 交互式手测，随后定位并为发现项开 issue。无
lease / checkpoint / workflow state——完全处于 issue 流水线之外，与全量任务模式
（带 task id）互不混用（skill 顶部显式模式分发）。派发表携带两个已验证
harness：openindu-website（`start-local-test.ps1`：gates / build / seeds / 验收
矩阵 + Portal / Admin / MCP 端点与账号）；openindu-scan（dotnet build / test /
run WinForms 流程，49 个测试）。版本 5.53.0 → 5.54.0。

## 涉及文件

| 文件                                                   | 改动类型 | 说明                        |
| ------------------------------------------------------ | -------- | --------------------------- |
| `plugins/openindu-control-tower/skills/test/SKILL.md`  | 修改     | 轻量模式分支 + 两项目派发表 |
| `AGENTS.md` / `README_ZH.md` / 插件 README             | 修改     | /test 命令行注明轻量形式    |
| `plugins/…/.claude-plugin/plugin.json` 等三份 manifest | 修改     | 版本 5.54.0                 |

## 触发原因

openindu-website #309 的后续诉求：owner 需要"起本地栈 → 手测 → 提单"的轻量
路径，而不必走完整 issue 流水线（lease / checkpoint / 状态机）。

## 影响评估

| 影响范围               | 说明                                                   |
| ---------------------- | ------------------------------------------------------ |
| 哪些 repo agent 受影响 | 无 agent 变更；全插件仓库获得 /test 的轻量调用形式     |
| 是否需要下游同步       | 否——版本号门控，下游 `/plugin update` 自行拉取         |
| 回滚方法               | revert PR #120（纯增量：skill 分支 + 文档行 + 版本号） |

## 验证记录

- [x] `check-workflow-docs` 一致（当时 25 skills 口径）
- [x] `check-pr-scope` 47 行 numstat（上限 400），测试文件未触碰
- [x] 本记录为 2026-12-29 台账回填（原 PR 未记 revision，审计发现后补）
