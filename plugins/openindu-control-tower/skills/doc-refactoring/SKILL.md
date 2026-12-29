---
name: doc-refactoring
description: "Turn a draft / legacy / stale design-doc set into a code-anchored, script-validated authoritative doc set. Use when the user asks to 把初稿或旧文档转成权威文档、重构设计文档、治理文档腐化 (doc rot), or when docs and code have visibly drifted. Seven phases: salvage the skeleton, pin the source baseline, automate fact extraction, research layer, registry-driven writing, claim markers with back-fill, and CI-style validation. Complements /codebase-analysis, which produces the code understanding this skill builds on."
---

# Doc Refactoring — draft → code-anchored doc set（初稿 → 权威文档集）

**Call `/principle` first** (RULE 1).

A methodology for refactoring documentation the way code is refactored. Distilled
from a real transformation: a hand-written docx draft (no anchors, one module
covered, facts drifted) became a doc set with per-claim source anchors, full
view coverage, a regeneration pipeline, and CI-style validation.

**One-line doctrine（一句话总纲）**: salvage the skeleton, rebuild the content —
turn "documents" from hand-maintained manuscripts into **build artifacts whose
source of truth is the code**.
（骨架继承、内容重造：把文档从手工手稿变成以代码为事实源的构建产物。）

This skill assumes the codebase understanding produced by `/codebase-analysis`;
it does not duplicate that flow.

---

## 0. What to salvage from the old draft（旧稿里救什么）

| Old-doc component                | Disposition                          | Criterion                                        |
| -------------------------------- | ------------------------------------ | ------------------------------------------------ |
| Method skeletons (4A, 4+1, TOC)  | **Inherit and complete**             | "How it is organized" does not rot               |
| Factual content (numbers, flows) | **Discard — history reference only** | "What it says" always drifts, and has no anchors |
| Hand-drawn diagrams              | **Regenerate from specs**            | Manual diagrams cannot be regenerated            |

Real case: the old draft's 4A skeleton survived into the new architecture doc
(two chapters were added: runtime & security, key decisions); every number in
it was re-derived from source.

## 1. Seven phases（七阶段）

### Phase 0 — Skeleton review（骨架审判）

Compare the old draft's TOC against the target skeleton chapter by chapter;
decide per chapter: inherit / complete / drop. Typical completions: runtime &
security views, decision records (decision × cost), difference mechanisms,
evolution roadmap.

### Phase 1 — Pin the baseline（基线钉住）

- Record per repo: commit, date, relationship to `main` — a "source baseline"
  table in the doc set's README.
- Declare two standing rules: **fact priority = source code > every old doc**,
  and **only merged-to-main counts as current** (unmerged branches go to a
  separate "in-flight" table, never into the current-state chapters).

### Phase 2 — Automate the fact layer（事实层自动化 — the root fix）

- Write an extractor script: framework introspection under **test settings**
  (in-memory DB, external services stubbed) emitting interfaces / models /
  enums / commands / configs into a `facts.json` — the **single source of
  truth** for anything countable. Docs cite facts; facts come from code. This
  kills transcription drift at the source (RULE 3: scripts over LLM copying).
- Safety rails (hard-won): **never load production settings** — some configs
  self-delete on load (`IS_DELETE_CONFIG`); set `PYTHONDONTWRITEBYTECODE`; leave
  no `__pycache__` in the audited repos.
- Diagrams become code too: diagram content lives in spec files, a generator
  emits the rendered artifacts.

### Phase 3 — Research layer（研究层）

- Per-service **read-only research notes** (line numbers allowed to drift;
  re-verify before a claim enters the doc body).
- An endpoints cheat-sheet (method / path / auth / permission / controller).
- A writing GUIDE that fixes: reading order (template → exemplar → cheat-sheet
  → research notes), a read-scope allowlist (**exclude `.venv/`,
  `site-packages/`, `worktrees/`, `.claude/`** — duplicate code pollutes every
  search), git read-only commands allowed, and **never run or import project
  code** during documentation work.

### Phase 4 — Writing layer（撰写层）

- **Split volumes**: mainline book + separate module books; the mainline keeps
  pointers only.
- A **story registry** (id / title / file / group / entry / owner-service /
  priority / lineage status) plus an API↔story map that yields a coverage
  table automatically.
- One **fixed template** and **one exemplar** that sets the information-density
  bar — "match it, don't pad".
- Per-story briefs generated from the registry (scope, interfaces to cover,
  notes to read).
- Long docs assemble from section files; machine-generated blocks are wrapped
  in begin/end markers and labeled "do not hand-edit".

### Phase 5 — Claim markers（口径标记体系）

| Marker                      | Meaning                                         | Aggregate product                |
| --------------------------- | ----------------------------------------------- | -------------------------------- |
| `【未核实】` unverified     | Cannot be verified in-repo; state what to check | Consolidated to-verify checklist |
| `【已知缺陷】` known-defect | Code-provable defect, with `path:line` evidence | Defect index                     |
| `path:line`                 | Anchor, relative to repo root                   | README conventions section       |
| lineage flags               | kept / changed / added vs the original ask      | Story registry status column     |

Markers turn silent doc rot into an **auditable** state.

### Phase 6 — Findings back-fill loop（回填闭环 — the convergence engine）

- A `findings.md` ledger records discrepancies discovered while writing:
  **record first, fix later**.
- Back-fill into upper-level docs only after **re-verifying each item against
  source** (never copy from the note); check items off.
- Effect: writing IS auditing — every story written corrects several upstream
  claims, and the doc set converges toward the code over rounds. This is how a
  draft actually becomes authoritative — iterated audit, not one big rewrite.

### Phase 7 — Validation closed-loop（校验闭环）

- A build script regenerates all marked sections; a check script validates
  interface references, coverage, **anchor validity**, stale claims, structure,
  links, and diagram syntax. **Non-zero exit = failure** — the doc set passes
  CI like code (RULE 2).
- The README documents the regeneration command sequence so anyone can refresh
  the doc set after touching source.

## 2. Target layout（落地清单）

```
<doc-set>/
  README.md            # reading order, marker conventions, baseline, regen commands
  01-… 05-*.md         # layered body (skeleton from the draft, facts from facts.json)
  <module>-volume/     # separate module books
  stories/             # template + exemplar + registry-driven story docs
  diagrams/            # generated from specs
  tools/               # extractor / facts.json / build / check / registry / specs
  _work/               # GUIDE / research notes / cheat-sheet / findings ledger / sections
  legacy/              # old drafts kept verbatim as decision archives — never cited as fact
```

## 3. Discipline（纪律 — real failures behind each rule）

1. **Verify anchors at write time.** Transcribed line numbers drift; a real
   case had 323/325 in the doc where source said 325/327.
2. **Declare and repeat the fact priority** before every writing session:
   source > research notes > system design > any old draft; conflicts resolve
   toward source.
3. **Code-leads-docs is the norm**: re-run extract + check periodically and
   record the baseline date — readers must know the doc set's freshness.
4. **Exclude vendored/duplicated trees** from every code search, or facts get
   polluted.
5. **Three independent review channels** for the finished set: fact-check
   (against code) / audience view (against readers) / cross-artifact
   consistency.
6. Report decks built from the doc set are an **audience layer**: they may
   cite its anchors and markers, but document-self-referential meta language
   (navigation, self-validation, process residue) stays out of slides.

## 4. Boundary（边界）

- No scripts ship with this skill — the extractor/build/check trio is written
  per project against its stack; this skill defines the contracts they must
  satisfy.
- Understanding the codebase is `/codebase-analysis`; retro-ing lessons into
  role memory is `/memory`. This skill starts after understanding exists.
