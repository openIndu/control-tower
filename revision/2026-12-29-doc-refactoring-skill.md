---
date: 2026-12-29
slug: doc-refactoring-skill
type: feature
related_spec: 016-doc-refactoring-skill
author: control-tower (Claude)
pr: openIndu/control-tower#124
---

# /doc-refactoring — 初稿文档集 → 代码锚定、可校验的权威文档集

## 变更摘要

按 spec/016 新增方法论 skill `/doc-refactoring`（自动触发，无参数契约）：把
初稿 / 旧设计文档重构为以代码为事实源的权威文档集。核心信条"骨架继承、内容
重造"；七阶段：骨架审判 → 基线钉住 → 事实层自动化（facts.json 唯一事实源，
绝不加载生产配置）→ 研究层 → 注册表驱动的撰写 → 口径标记（`未核实` /
`已知缺陷` / `path:line`）+ findings 回填闭环 → build/check 校验闭环（退出码
非零即失败）。与 `/codebase-analysis`（前置）和 `/memory`（经验沉淀）显式分工。
版本 5.56.0 → 5.58.0（中间因 #125 先合入取走 5.57.0，本 PR rebase 后错峰）。
附带修复 #122 遗留：README_ZH 合并冲突标记、EN README 技能计数陈旧、spec 索引
缺 015 行。

## 涉及文件

| 文件                                                             | 改动类型 | 说明                             |
| ---------------------------------------------------------------- | -------- | -------------------------------- |
| `plugins/openindu-control-tower/skills/doc-refactoring/SKILL.md` | 新增     | 方法论正文（七阶段、纪律、边界） |
| `spec/016-doc-refactoring-skill.md`                              | 新增     | 设计规格                         |
| `reference/manifest.yaml` + 四份命令清单 + Codex 元数据          | 修改     | 注册（28 skills）                |
| 三份 manifest                                                    | 修改     | 版本 5.58.0                      |

## 触发原因

一次真实文档重构实战（初稿 docx → 代码锚定文档集，含多 agent 对抗评审与两轮
修复）沉淀出的工作论：文档腐化（锚点漂移、口径漂移、无校验闭环）是组织级
普遍税负；现有技能只有"理解代码"（/codebase-analysis）与"经验沉淀"（/memory），
缺中间杠杆最大的一环。

## 影响评估

| 影响范围               | 说明                     |
| ---------------------- | ------------------------ |
| 哪些 repo agent 受影响 | 无 agent 变更            |
| 是否需要下游同步       | 否——版本号门控           |
| 回滚方法               | revert PR #124（纯增量） |

## 验证记录

- [x] 本地全套校验（prettier / plugin validate --strict / check-workflow-docs /
      check-version-bump）+ 远程 CI 步骤级 17/17 绿（CI 红为组织级 route 漂移，
      见 #125）
- [x] 运行时冒烟：无上下文子代理仅凭 SKILL.md + 微型夹具完整走通七阶段（三分法
      判定、锚点当场复核、findings 回填均正确）
- [ ] 首次实战采用（spec/016 验收 #6）——待记录
