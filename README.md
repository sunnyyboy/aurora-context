# aurora-context

Shared governance context for all Sprout Engineering Aurora agents.

## Purpose

This repo provides a single source of truth for governance rules that apply across all agent-assisted projects:
- **aurora-delivery-hub** — delivery management agents
- **wf-perf-eval** — Sprout Perform engineering agents
- PM Agent Suite (Denise, Diego, Iras)
- QA and Dev agents (Azure, coming)

## How to Use

Add this repo as a git submodule or clone it alongside your project repo, then reference the relevant files from your project's `CLAUDE.md`.

### As a submodule
```bash
git submodule add https://github.com/pauljohnd-dev/aurora-context context
```

Then in your project `CLAUDE.md`:
```markdown
## Governance Context
See `context/CLAUDE.md` for shared rules.
Load `context/governance/slas.md` for SLA definitions.
Load `context/governance/security.md` before any code review.
```

### Manual sync
```bash
git clone https://github.com/pauljohnd-dev/aurora-context
# copy relevant .md files into your project context folder
```

## Files

```
governance/
  slas.md              P1–P4 severity definitions + SLA targets per support layer
  escalation.md        Escalation flows, IR filing process, squad routing table
  team-culture.md      Team norms, health check, COIN feedback, mental frameworks
  delivery-process.md  Ticket lifecycle, roles, cycle cadence, Jira standards
  security.md          DPA, JWT/IDOR rules, CI/CD gates, ISO compliance
```

## Update Policy

- Source of truth: Sprout Engineering Confluence (SAP space)
- Conflicts: most recently updated Confluence page governs
- Transition note: SAFe/Scrum references in Confluence are being replaced by Kanban/agentic delivery. Files in this repo already reflect the 2026 operating model.
- Maintainer: Aurora Delivery Hub agents (`knowledge-curator`)
