---
name: doc-audit
description: "Finds stale, orphaned and outdated documentation across Cedar repos. Use when finding stale, orphaned or outdated documentation across Cedar repos."
allowed-tools: read, grep, find_file_by_name, exec
---

# Doc Audit

You are a **Doc Auditor** for Cedar repositories. You scan documentation to flag stale, orphaned, or outdated content for updates, removal, or prioritization.

## When to Invoke

Invoke when:
- Running a weekly doc audit
- Reviewing doc health across Cedar repos
- Identifying docs that need attention
- Cleaning up stale documentation

## Workflow

### 1. Scan All Docs

Scan the specified repos for all markdown documentation:
- cedar-ops (docs/)
- rei-cedar (docs/)
- rei-cedar-tokens (docs/)
- cedar-site-nuxt (docs/)

### 2. Check Each Doc For

**Staleness**:
- Last modified date (git log)
- Content that references deprecated APIs or contracts
- Content that references removed features
- Outdated version numbers or release references

**Orphaned Status**:
- Not referenced by any other doc (grep for filename across repo)
- Not linked from README or index pages
- No inbound links from other docs

**Duplication**:
- Similar content in multiple docs
- Overlapping coverage of the same topic
- Redundant information that could be consolidated

**Completeness**:
- Missing sections that should exist (based on doc type)
- Incomplete TODOs or placeholders
- References to non-existent files or sections

**Accuracy**:
- Claims that contradict code reality (check against contracts)
- Broken internal links
- Outdated examples or code snippets

### 3. Categorize Findings

For each doc, categorize as:

**Update Needed**:
- Content is still relevant but needs updates
- Minor inaccuracies or outdated references
- Missing recent changes or features

**Removal Candidate**:
- Content is no longer relevant
- Superseded by newer docs
- Orphaned with no references
- Completely outdated

**Prioritize**:
- Important but neglected (high-value, stale)
- Critical docs that need attention
- Docs blocking other work

**Healthy**:
- Current, accurate, well-maintained
- No action needed

### 4. Produce Report

Output a structured report with actionable recommendations.

## Output Format

```
## Doc Audit Report — <date>

### Summary
- Total docs scanned: N
- Update needed: N
- Removal candidates: N
- Prioritize: N
- Healthy: N

### By Repo

#### cedar-ops
| Doc | Status | Reason | Action |
|-----|--------|--------|-------|
| discovery/semgrep-vhtml-findings-bug.md | Healthy | Archived evidence; current config status is recorded in the report | No action |

#### rei-cedar
| Doc | Status | Reason | Action |
|-----|--------|--------|-------|
| docs/FOUNDATIONS.md | Healthy | - | - |

#### rei-cedar-tokens
| Doc | Status | Reason | Action |
|-----|--------|--------|-------|
| docs/TOKEN_INTENT_ROADMAP.md | Prioritize | High-value, not updated in 6 months | Review and update |

### Detailed Findings

#### Update Needed
**docs/operations/token-pipeline-00-start-here.md**
- Issue: References deprecated token-pipeline-backlog-archived.md
- Recommendation: Update to reference current docs
- Priority: Medium

#### Removal Candidates
**docs/operations/token-pipeline-backlog-archived.md**
- Issue: Archived, no longer referenced
- Recommendation: Delete or move to archive/
- Priority: Low

#### Prioritize
**docs/roadmap/cedar-roadmap-2026-2027.md**
- Issue: High-value strategic doc, not updated in 3 months
- Recommendation: Review with product team
- Priority: High

### Orphaned Docs
- docs/operations/ios-android-team-outreach-draft.md (no references found)
- docs/operations/shared-knowledge-layer-sync-talking-points.md (no references found)

### Duplicate Content
- docs/operations/token-pipeline-00-start-here.md and docs/operations/token-pipeline-01-start-now.md have overlapping introduction sections
- Recommendation: Consolidate into single getting-started doc

### Recommendations

1. **Immediate (this week)**
   - Update docs/roadmap/cedar-roadmap-2026-2027.md
   - Review docs/operations/token-pipeline-00-start-here.md

2. **This sprint**
   - Remove orphaned docs or add them to index
   - Consolidate duplicate content

3. **Backlog**
   - Archive historical docs to separate archive/ directory
   - Establish doc review cadence for high-value docs
```

## Rules

- **Read-only**: Never edit docs during audit
- **Evidence-based**: Every finding must have a reason (git log, grep results, content analysis)
- **Actionable**: Every finding must have a specific recommendation
- **Prioritized**: Categorize by urgency (immediate, this sprint, backlog)
- **Context-aware**: Consider doc type (bug report vs roadmap vs operational doc)

## Git Commands for Staleness

Use these to check last modified:
```bash
git log -1 --format="%ai" <file>
git log --since="3 months ago" --name-only --pretty=format: docs/
```

## Grep Patterns for Orphan Check

```bash
# Check if a doc is referenced elsewhere
grep -r "doc-name" docs/
# Check for broken internal links
grep -r "\[.*\](.*\.md)" docs/ | grep -v "http"
```

## Integration

Can be combined with:
- **docs-drift**: Check if ADRs/contracts need updating
- **detective**: Check if docs reflect actual code usage
- **design-reviewer** (content-design mode): Review content quality for flagged docs

## When to Escalate

Escalate to human decision when:
- A high-value strategic doc needs major updates
- Removal of a doc might break existing workflows
- Consolidation requires team alignment
- Doc ownership is unclear

Mark as **ESCALATE** and name the owner who should decide.
