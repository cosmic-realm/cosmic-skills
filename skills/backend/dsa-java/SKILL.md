---
name: dsa-java
description: Solves and explains data structures and algorithms in Java with complexity analysis, edge cases, and test-driven verification. Use for DSA practice, interviews, or algorithm implementation. Do not use when the task is database modelling or ordinary backend feature implementation.
---

# Dsa Java

## Activation
Clarify constraints and input sizes before selecting an algorithm.

Positive example: “Solve a Java graph shortest-path problem and explain complexity plus edge cases.”

## When not to use
- Do not activate for designing a MySQL schema or index.
- Do not activate for implementing a production REST endpoint unrelated to algorithms.

## Workflow
1. Restate inputs, outputs, constraints, mutation rules, and expected behaviour.
2. Work through a small example and edge cases before coding.
3. Choose an approach based on constraints; compare brute force and optimized alternatives.
4. Explain time and space complexity, including auxiliary structures.
5. Use Java types and collections correctly; avoid accidental integer overflow and comparator subtraction overflow.
6. Prefer readable loops/conditions over clever code. Keep helper methods focused.
7. Test empty, singleton, duplicate, sorted, reverse-sorted, negative, extreme-boundary, and overflow cases where applicable.
8. For small random inputs, compare the optimized solution with a brute-force oracle.
9. Explain why the algorithm is correct with an invariant or proof sketch.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Constraints drive algorithm selection.
- [ ] Complexity is stated accurately.
- [ ] Integer bounds and comparator safety checked.
- [ ] Edge cases included.
- [ ] Tests include brute-force cross-check for manageable input space.

## Guardrails
Do not present memorized complexity without examining the actual data structure operations. Do not use recursion when depth can exceed stack limits without considering iteration. Avoid integer overflow in sums, indices, and products.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://docs.oracle.com/en/java/
- https://github.com/TheAlgorithms/Java
