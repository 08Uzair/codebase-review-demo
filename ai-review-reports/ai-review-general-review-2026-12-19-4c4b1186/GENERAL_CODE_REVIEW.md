# General Code Review

- **Repository:** 08Uzair/codebase-review-demo
- **Target:** Pull request [#2](https://github.com/08Uzair/codebase-review-demo/pull/2)
- **Commit:** `de6535efd1cede1d5213791757093cb04dcee2c3`
- **Base commit:** `360cd99268bf68271b1b5de17d051a393b767006`
- **Review date:** 2026-12-19T05:56:38.062Z
- **Review mode:** General
- **AI model:** groq · openai/gpt-oss-120b

## Summary

The new open task count displays incorrect values due to a logic error in the filter condition.

## Severity breakdown

| Severity | Findings |
| --- | ---: |
| critical | 0 |
| high | 1 |
| medium | 0 |
| low | 0 |
| informational | 0 |
| **Total** | **1** |

## General code findings

### 1. [HIGH] Open task count uses completed filter

- **Category:** correctness
- **Location:** [app.js:19-20](https://github.com/08Uzair/codebase-review-demo/blob/de6535efd1cede1d5213791757093cb04dcee2c3/app.js#L19-L20)
- **Confidence:** 99%
- **Function/component:** renderTasks
- **Current implementation:** Counts tasks where task.completed is true and labels them as open tasks.

**Problem:** The filter should select tasks that are NOT completed.

**Why it matters:** Users see an inaccurate open‑task count, misleading the UI state.

**Recommended fix:** Invert the filter condition to count tasks that are not completed.

**Suggested implementation:**

```
const openTasks = tasks.filter((task) => !task.completed).length;
```

**Expected benefit:** Correct open‑task count displayed to users.

**GitHub publication:** published

## Scope and safety

This report contains analysis and recommendations only. The review did not modify, commit, or push changes to the reviewed application source.