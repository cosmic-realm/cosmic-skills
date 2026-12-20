---
name: enterprise-data-tables
description: Implements accessible data tables and grids with filtering, sorting, pagination, selection and virtualization. Use when building or optimizing complex data-heavy frontend table interactions. Do not use when designing database queries or general cache behavior.
---

# Enterprise Data Tables

## Activation

Activate when building or optimizing complex data-heavy frontend table interactions.

Positive example: "Build a paginated store transaction table with server sorting, filtering and selection."

Also applicable: "Make a large CRM grid responsive and performant while preserving accessible headers."

## When not to use

- Route "Improve the SQL execution plan for a slow sorting query." to `mysql-query-optimization`.
- Route "Implement cache invalidation for a resource mutation outside table behavior." to `frontend-data-fetching`.

## Workflow

1. Inspect dataset size, API contract, row identity, sorting and filtering semantics, permissions and required accessibility interactions.
2. Choose server-side or client-side data operations based on volume and authoritative contract; keep filter and page state consistent, resetting page when filters change.
3. Use stable row keys and selection semantics across pages; distinguish loaded rows from all matching rows and confirm bulk actions.
4. Choose native table semantics when possible; use an accessible grid pattern for interactive grids and virtualization only for measured row-rendering cost.
5. Test empty, loading, failure, sorting, pagination, selection, keyboard interactions and stale requests; benchmark large representative datasets.

## Success criteria (measurable)

- [ ] Sorting, filtering and pagination results match API semantics and row selection remains correct across changes.
- [ ] Accessible table headers or grid keyboard behavior and focused rows are verified.
- [ ] A representative large dataset meets the agreed rendering budget or its measured limitation is documented.

## Guardrails

- Do not fetch unbounded datasets merely to virtualize them, imply all rows are selected when only loaded rows are selected, or bypass permission checks.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://tanstack.com/table/latest/docs/framework/react/guide/virtualization
- https://www.w3.org/WAI/ARIA/apg/patterns/
