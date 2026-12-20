---
name: realtime-voice-ai
description: Implements interactive audio model sessions with turn detection and interruption handling. Use when building voice-to-voice AI conversations. Do not use when streaming text responses or evaluating existing audio quality.
---

# Realtime Voice Ai

## Activation

Activate when building voice-to-voice AI conversations.

Positive example: "Stop agent speech when the caller interrupts."

Also applicable: "Handle audio playback and reconnect in a voice assistant."

## When not to use

- Route "Stream text tokens to a web chat." to `llm-streaming-engineering`.
- Route "Measure transcription and audio understanding errors." to `multimodal-ai-evaluation`.

## Workflow

1. Choose transport, audio format, consent flow and target latency.
2. Track captured and played audio, turn boundaries and cancellation so unheard audio does not remain as heard context.
3. Bound tools, session lifetime and reconnect semantics, and provide mute and human handoff.
4. Test noisy speech, overlapping turns, interruption, dropped connection and consent withdrawal.

## Success criteria (measurable)

- [ ] Interrupted playback ceases within the agreed threshold.
- [ ] Unheard audio is excluded from resumed context.
- [ ] Latency and failed turns are measured.

## Guardrails

- Do not record or transmit audio without required consent; avoid identity imitation without permission.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/realtime-conversations
- https://developers.openai.com/api/docs/guides/realtime
