---
spec_id: 016-doc-refactoring-skill
title: Doc-refactoring methodology skill — draft doc sets into code-anchored, CI-validated ones
status: finalized
author: control-tower
created: 2026-12-29
updated: 2026-12-29
supersedes:
related_repos:
  - control-tower
implementing_agents:
  - control-tower
related_rules:
  - RULE 2
  - RULE 3
  - RULE 7
---

# Doc-refactoring methodology skill — draft doc sets into code-anchored, CI-validated ones

> **Finalized 2026-12-29** — shipped via PR #124; arbiter review was bypassed with maintainer direct-merge approval (recorded during the 2026-12-29 ledger reconciliation). A runtime smoke test (an agent with no prior context executing the seven phases on a micro fixture) passed before merge.

## 1. 背景（WHY）

Documentation rot is a standing tax on every repo: design docs written as
hand-maintained manuscripts drift from code, transcribed line numbers go
stale, and unverifiable claims mix silently with verified ones. The org
currently has a skill for **understanding** a codebase (`/codebase-analysis`)
and a skill for **retro-ing lessons** (`/memory`), but no skill for the
in-between step with the highest leverage: turning an existing draft / legacy
doc set into an authoritative one whose source of truth is the code.

The methodology was validated end-to-end on a real transformation (a 2024
docx draft with no anchors and one covered module became a 2026 doc set with
per-claim anchors, full 4+1 coverage, a facts-extraction pipeline, and
CI-style validation), including a full adversarial review cycle that caught:
unverified baselines presented as fact, promised-but-missing anchors, and
document-self-referential language leaking into audience-facing artifacts.
This spec proposes distilling that methodology into the catalog skill
`/doc-refactoring`.

## 2. 设计要点（WHAT）

1. New methodology skill `skills/doc-refactoring/SKILL.md` (auto-invoked, no
   argument contract, no shipped scripts): a seven-phase flow — skeleton
   salvage → baseline pinning → automated fact extraction → research layer →
   registry-driven writing → claim markers with findings back-fill →
   build/check closed-loop.
2. **Core doctrine**: salvage the skeleton, rebuild the content — docs become
   build artifacts whose facts come from an extractor (`facts.json` as single
   source of truth), not from transcription.
3. **Safety rails** encoded as hard rules: never load production settings
   during extraction (self-deleting configs), exclude vendored/duplicated
   trees from searches, never run project code while documenting.
4. **Claim markers** (`unverified` / `known-defect` / `path:line` anchors)
   with script-aggregated indexes, so doc rot becomes auditable.
5. **Findings back-fill loop**: discrepancies found while writing are
   recorded, re-verified against source, then back-filled — writing is
   auditing; the set converges to the code over rounds.
6. **Complements, not duplicates**: starts where `/codebase-analysis` ends;
   hard-won lessons route to `/memory`; audience-facing decks are an explicit
   "audience layer" over this "facts layer".

## 3. 影响范围

| 仓库          | 影响文件 / 模块                                                                               | 由谁落地      |
| ------------- | --------------------------------------------------------------------------------------------- | ------------- |
| control-tower | `plugins/openindu-control-tower/skills/doc-refactoring/SKILL.md`（新增）                      | control-tower |
| control-tower | `spec/016-*.md` + spec 索引（补 015 缺行）；manifest.yaml、四个命令清单、Codex 元数据、版本号 | control-tower |
| control-tower | README_ZH.md 合并残留冲突标记修复（#122 遗留）                                                | control-tower |

## 4. 实施路径（HOW）

### 阶段 1 — Skill 落地与校验

- 起点：main（#122 之后）。
- 改动：SKILL.md + spec/016 + manifest 注册 + 四清单 + `sync-codex-skills`
  再生成 + 版本 5.56.0 → 5.57.0；顺手修复 README_ZH 的 #122 冲突残留与
  spec 索引缺 015 行两处既有缺陷（独立 commit，PR 描述中单列）。
- 验收：check-workflow-docs / check-version-bump / check-pr-scope /
  prettier / `claude plugin validate --strict` 全绿。
- 回滚：关闭 PR；纯新增，无分发影响。

### 阶段 2 — 首次实战采用

- 起点：任一持有旧设计文档的仓库。
- 改动：按 skill 七阶段跑一轮真实文档重构，产出带 facts 管线与校验闭环
  的文档集。
- 验收：文档集 check 脚本非零退出即失败的 CI 化；一个 findings 回填闭环
  的实际记录。
- 回滚：不适用（运行时方法论）。

## 5. 回滚计划

Additive skill — reverting the PR removes it. No engine, rules, or downstream
changes. The two incidental repairs (README_ZH markers, spec index row 015)
are independently revertible commits.

## 6. 验收标准

| #   | Criterion                                                         | Executable verification                                              |
| --- | ----------------------------------------------------------------- | -------------------------------------------------------------------- |
| 1   | Skill follows repo contracts (RULE 1 call, name=dir, frontmatter) | `check-workflow-docs.mjs` green                                      |
| 2   | Registered and discoverable everywhere                            | manifest.yaml + 4 command inventories + `.agents/skills` regenerated |
| 3   | Version bumped for plugin distribution                            | `check-version-bump.mjs` green; 5.57.0 in both manifests             |
| 4   | Formatting and plugin lint pass                                   | `prettier --check` + `claude plugin validate --strict`               |
| 5   | No business-specific references in the skill body                 | Manual read: generic wording, anonymized real cases                  |
| 6   | First real adoption recorded on a doc-set refactor                | A linked PR/comment referencing /doc-refactoring                     |
