---
date: 2026-12-29
slug: route-openindu-scan
type: other
related_spec: —
author: control-tower (Claude)
pr: openIndu/control-tower#125
---

# route：补录 openindu-scan 并对账 cim/vision 模块漂移

## 变更摘要

`route.json` 补录组织仓库 openindu-scan（2026-12-16 创建：工业视觉扫描平台，
phase=application、type=scan、csharp，6 个 .csproj 模块——core / benchmarks /
tests / Cognex / Hikrobot / Keyence 插件）。其缺录使 "route.json covers every
org repo" CI 门禁自 2026-12-16 起对所有新 PR 红灯（PR #123 通过仅因其 CI 早于
该日期）。同时修复被该失败掩盖的模块漂移（CI 的 modules 检查步骤自 12-16 起
一直被 skip）：openindu-cim `modules: ["."]` → 5 个探测到的 .csproj 模块；
openindu-vision `modules: ["."]` → `["Contracts"]`。版本 5.56.0 → 5.57.0
（reference/ 属分发内容）。

## 涉及文件

| 文件                                               | 改动类型 | 说明                |
| -------------------------------------------------- | -------- | ------------------- |
| `plugins/…/reference/route.json` + 根 `route.json` | 修改     | +1 仓、2 仓模块对账 |
| 三份 manifest                                      | 修改     | 版本 5.57.0         |

## 触发原因

PR #124 的 CI 因组织级漂移变红（与该 PR 改动无关，步骤级取证 17/17 绿）；
修复时暴露第二层被掩盖的 cim/vision 模块漂移。

## 影响评估

| 影响范围               | 说明                                             |
| ---------------------- | ------------------------------------------------ |
| 哪些 repo agent 受影响 | station-control 域新增可派发仓；路由查询口径修复 |
| 是否需要下游同步       | 否——版本号门控                                   |
| 回滚方法               | revert PR #125（纯数据增量）                     |

## 验证记录

- [x] `detect-modules --check`（修复前失败 → 修复后通过）；本地全套校验绿
- [x] PR #125 CI 全绿，五道原先红/跳过的步骤（覆盖、模块、席位、scope、roster）
      全部实跑通过
- [x] 本记录为 2026-12-29 台账回填（原 PR 未记 revision，违反 route 变更必记
      仓规，审计发现后补）
