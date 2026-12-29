---
date: 2026-12-13
slug: website-release
type: other
related_spec: —
author: control-tower (Claude)
pr: openIndu/control-tower#123
---

# Website 发布路由：区分 in-tree 组件与 Studio，显式 /release 走 ACR helper

## 变更摘要

`route.json` 的 `openindu-website` 条目重构为"组件型 monorepo"口径：`submodules`
收敛为 `["openindu-studio"]`（Studio 独立发版），新增 `components` 数组登记
backend / admin / portal / sites；发布流说明改为——显式 `/release` 使用 website
仓自身的 `scripts/release.py`（推送 Aliyun ACR + Gitee infra-deploy PR），Sites
使用独立实例模板。`/build` 与 `/publish` 两个 skill 顶部各增加同一段指路：显式
website 发布遵循该仓 `.claude/commands/release.md`，仅用 Aliyun ACR、复用已
记录的发布证据，**独立调用 `/build` 或 `/publish` 不授权组合操作**；正文
"submodule" 术语统一改为 "component"。版本 5.56.0 → 5.60.0（分支原定 5.57.0，
因 main 期间前进至 5.59.0，合并冲突解决时按次版本 +1 规则重定为 5.60.0）。

## 涉及文件

| 文件                                               | 改动类型 | 说明                                                        |
| -------------------------------------------------- | -------- | ----------------------------------------------------------- |
| `plugins/…/reference/route.json` + 根 `route.json` | 修改     | website 条目：submodules/components/发布流                  |
| `plugins/…/skills/build/SKILL.md`                  | 修改     | website /release 指路段 + 术语统一                          |
| `plugins/…/skills/publish/SKILL.md`                | 修改     | website /release 指路段                                     |
| 三份 manifest（plugin / codex / marketplace）      | 修改     | 版本 5.60.0                                                 |
| `revision/2026-12-13-website-release.md`           | 新增     | 本记录（原为一行占位，2026-12-29 冲突解决时按台账规范补全） |

## 触发原因

website 聚合仓的实际形态已从"三个子模块聚合"演进为"组件型 monorepo + 独立
Studio"；显式发布有了仓内 `scripts/release.py` helper，路由数据与 /build、
/publish 的指引需要与之对齐，避免独立命令被误用作组合发布的授权。

## 影响评估

| 影响范围               | 说明                                                       |
| ---------------------- | ---------------------------------------------------------- |
| 哪些 repo agent 受影响 | release 席（RULE 11 步骤④⑤的 website 路径改走仓内 helper） |
| 是否需要下游同步       | 否——版本号门控（5.60.0）                                   |
| 回滚方法               | revert PR #123                                             |

## 验证记录

- [x] `sync-route --check`（两份 route.json 一致）
- [x] prettier --check（含合并后的 build/publish SKILL.md）
- [x] 本记录补全 + 索引行回填满足 2026-12-29 新上的 revision 索引闭合门
