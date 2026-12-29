---
date: 2026-12-29
slug: ledger-backfill
type: other
related_spec: —
author: control-tower (Claude)
pr: openIndu/control-tower#127
---

# 治理台账回填：#120–#126 revision 记录、索引闭合与 spec 状态收口

## 变更摘要

三路 agent 审计（skills / agents / workflow-docs）发现治理台账三处断裂并全部
修复：① PR #120–#125 落地时均未记 revision（其中 #125 违反 "route.json 变更
必须记 revision" 的仓规）——回填 6 条记录（含 #126 内容卫生）；② revision
索引停在 2026-11-02（96 文件 vs 83 行）——回填 13 行缺行 + 6 行新记录，索引
闭合 102 = 102；③ spec 状态失同步——007 的 \`finalized\` 对齐索引的
\`superseded\`（补完 PR #103 中断的翻转），014/015/016 由 draft 置 finalized
并注明"经维护者直合、未走 arbiter 复审"（2026-12-29 维护者决策）。同时回填
#119 记录的 \`pr: pending\`。纯治理目录变更（spec/、revision/），不触及插件
分发内容，无版本号变更。

## 涉及文件

| 文件                                                                     | 改动类型 | 说明                                              |
| ------------------------------------------------------------------------ | -------- | ------------------------------------------------- |
| `revision/2026-11-27-*.md` ×3、`revision/2026-12-29-*.md` ×4（含本记录） | 新增     | 7 条记录（6 回填 + 1 自记录）                     |
| `revision/README.md`                                                     | 修改     | 索引 +19 行（13 缺行 + 6 新记录），闭合 102 = 102 |
| `revision/2026-11-11-solo-maintainer-local-l3.md`                        | 修改     | pr: pending → #119                                |
| `spec/007-*.md`、`spec/014-*.md`、`spec/015-*.md`、`spec/016-*.md`       | 修改     | 状态收口 + finalize 注记                          |
| `spec/README.md`                                                         | 修改     | 014/015/016 索引状态列 → finalized                |

## 触发原因

对仓库 skill / agent / workflow 的综合评审发现"changelog 一一对应可回溯"的
承诺已失效（双缺口：记录缺失 + 索引断档），spec 状态与发布事实脱节。

## 影响评估

| 影响范围               | 说明                         |
| ---------------------- | ---------------------------- |
| 哪些 repo agent 受影响 | 无 agent 变更                |
| 是否需要下游同步       | 否——非分发内容               |
| 回滚方法               | revert PR #127（纯台账文本） |

## 验证记录

- [x] 索引闭合断言：记录文件数 102 == 索引链接数 102（脚本核对）
- [x] prettier --check 全绿（含 CRLF 规范化）
- [ ] 后续：CI 化对账（文件数==索引行数）与 spec/revision 状态一致性——由
      根因门禁 PR（计数断言批次）承接
