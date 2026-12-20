# Skill routing evaluations

`routing-cases.json` contains one positive and two negative prompts per skill. Run the fixtures against each agent using the same model/version, repository snapshot, tool permissions, and system settings. Record which skills were activated, task outcome, and approximate context tokens.

## Scoring

- **Positive recall** = positive cases that activate the expected skill / all positive cases. Target >= 90%.
- **Negative specificity** = negative cases where the skill stays inactive / all negative cases. Target >= 95%.
- **Unnecessary activation** = unrelated skills loaded for a task. Target <= 1 unless the task explicitly spans multiple domains.
- **Outcome** = applicable skill success criteria supported by test output, diffs, metrics, or explicit decisions. Target 100% of applicable checks evidenced.

For each run, record date, agent/version, model, repository commit, routing scores, context usage, missed activations, false activations, and fixes. Add every observed false-positive or false-negative prompt as a regression fixture. These are routing tests; they do not replace correctness, security, or integration testing.
