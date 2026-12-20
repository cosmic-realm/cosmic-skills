# AI and Agentic AI Engineering research and routing notes

Research date: 2026-12-20. Baseline: 208 skills including 17 AI-domain skills. This expansion adds 40 original workflows, not copied vendor instructions. The authoritative registry and checksum fixture preserve all existing skills; only the ai-engineering aggregate grows.

## Design and research decisions

- Provider-neutral workflows with version-matched official documentation; capabilities and SDK details differ by provider. Structured response validation must handle refusal, partial results and business constraints separately from syntax.
- Retrieval: preserve revision-aware provenance and ACLs from ingestion through fusion and reranking; evaluate against simpler baselines. GraphRAG is optional; the Microsoft research implementation is in maintenance mode, so avoid treating it as a required dependency.
- Runtime: distinguish conversation state, persistent memory, workflow checkpoints, approval evidence, and background job lifecycle. MCP authorization and A2A conformance must be checked against the negotiated protocol revision.
- Evaluation: prefer portable assertions, labeled datasets and human-calibrated grading. OpenAI hosted Evals was discontinued November 30, 2026; consult its [migration guide](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).
- LLMOps: measure quality, latency, cost and resource tradeoffs against fixed baselines; enforce budget, privacy, compatibility and release gates.
- Safety: architectural authorization and scoped tools remain necessary even if a prompt injection filter is used; no production attack testing by default. Governance records do not constitute legal certification.

## Per-skill evidence and routing boundaries


### llm-application-engineering

| Skill | Research sources | Distinct routing boundary |
|---|---|---|
| `prompt-engineering` | [Reference 1](https://developers.openai.com/api/docs/guides/prompt-engineering), [Reference 2](https://mlflow.org/docs/latest/genai/prompt-version-mgmt/prompt-registry/) | optimizing token budgets or agent repository context; hand off to `ai-token-optimization` or `agent-context-engineering`. |
| `llm-api-integration` | [Reference 1](https://developers.openai.com/api/docs/guides/prompt-engineering), [Reference 2](https://platform.claude.com/docs/en/api/overview) | choosing model tiers or configuring shared gateway quotas; hand off to `llm-model-routing` or `llm-gateway-engineering`. |
| `llm-function-calling` | [Reference 1](https://developers.openai.com/api/docs/guides/function-calling), [Reference 2](https://genai.owasp.org/) | integrating MCP transport or designing tool authorization policy; hand off to `mcp-engineering` or `agent-hooks-policy`. |
| `llm-structured-extraction` | [Reference 1](https://developers.openai.com/api/docs/guides/structured-outputs), [Reference 2](https://json-schema.org/) | enforcing a generic output safety policy or parsing document layout; hand off to `llm-guardrails` or `document-parsing-ocr`. |
| `llm-streaming-engineering` | [Reference 1](https://developers.openai.com/api/docs/guides/streaming-responses), [Reference 2](https://github.com/openai/openai-node/blob/main/docs/helpers.md) | implementing realtime voice or general frontend rendering; hand off to `realtime-voice-ai` or `frontend-state-management`. |
| `multimodal-ai-engineering` | [Reference 1](https://developers.openai.com/api/docs/guides/images-vision), [Reference 2](https://platform.claude.com/docs/en/build-with-claude/vision) | building OCR ingestion pipelines or scoring multimodal outputs; hand off to `document-parsing-ocr` or `multimodal-ai-evaluation`. |
| `llm-conversation-engineering` | [Reference 1](https://developers.openai.com/api/docs/guides/conversation-state), [Reference 2](https://openai.github.io/openai-agents-python/running_agents/) | persisting long-term agent memories or checkpointing workflow execution; hand off to `agent-memory-architecture` or `agent-checkpoint-engineering`. |
| `realtime-voice-ai` | [Reference 1](https://developers.openai.com/api/docs/guides/realtime-conversations), [Reference 2](https://developers.openai.com/api/docs/guides/realtime) | streaming text responses or evaluating existing audio quality; hand off to `llm-streaming-engineering` or `multimodal-ai-evaluation`. |

### advanced-rag-engineering

| Skill | Research sources | Distinct routing boundary |
|---|---|---|
| `document-parsing-ocr` | [Reference 1](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept-layout), [Reference 2](https://developers.llamaindex.ai/python/framework/understanding/rag/loading/) | selecting chunk boundaries or reasoning over images in user conversations; hand off to `rag-chunking-engineering` or `multimodal-ai-engineering`. |
| `rag-chunking-engineering` | [Reference 1](https://developers.llamaindex.ai/python/framework/module_guides/loading/node_parsers/), [Reference 2](https://developers.llamaindex.ai/python/framework/understanding/rag/loading/) | parsing raw documents or evaluating final answer grounding; hand off to `document-parsing-ocr` or `rag-evaluation`. |
| `embedding-engineering` | [Reference 1](https://developers.openai.com/api/docs/guides/embeddings), [Reference 2](https://huggingface.co/docs/hub/en/sentence-transformers) | tuning ANN storage indexes or designing full RAG systems; hand off to `vector-database-engineering` or `rag-engineering`. |
| `hybrid-retrieval-engineering` | [Reference 1](https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking), [Reference 2](https://learn.microsoft.com/en-us/azure/search/search-relevance-overview) | tuning underlying text indexes or reranking retrieved candidates; hand off to `search-index-engineering` or `reranking-engineering`. |
| `reranking-engineering` | [Reference 1](https://docs.cohere.com/docs/rag-with-cohere), [Reference 2](https://learn.microsoft.com/en-us/azure/search/search-relevance-overview) | choosing first-stage fusion or evaluating answer correctness; hand off to `hybrid-retrieval-engineering` or `rag-evaluation`. |
| `rag-query-transformation` | [Reference 1](https://docs.cohere.com/docs/rag-with-cohere), [Reference 2](https://microsoft.github.io/graphrag/query/overview/) | ranking retrieved documents or optimizing prompt templates generally; hand off to `reranking-engineering` or `prompt-engineering`. |
| `graph-rag-engineering` | [Reference 1](https://microsoft.github.io/graphrag/query/overview/), [Reference 2](https://github.com/microsoft/graphrag) | designing relational tables or ordinary vector search; hand off to `relational-data-modeling` or `vector-database-engineering`. |
| `rag-knowledge-lifecycle` | [Reference 1](https://developers.llamaindex.ai/python/framework/understanding/rag/loading/), [Reference 2](https://learn.microsoft.com/en-us/azure/search/search-relevance-overview) | selecting chunking or designing generic data pipelines; hand off to `rag-chunking-engineering` or `data-pipeline-architecture`. |

### agent-runtime-engineering

| Skill | Research sources | Distinct routing boundary |
|---|---|---|
| `agent-checkpoint-engineering` | [Reference 1](https://langchain-ai.github.io/langgraph/concepts/persistence/), [Reference 2](https://docs.langchain.com/oss/python/langgraph/durable-execution) | designing the overall agent loop or long-term memory; hand off to `agent-harness-engineering` or `agent-memory-architecture`. |
| `agent-human-in-the-loop` | [Reference 1](https://langchain-ai.github.io/langgraph/concepts/human_in_the_loop/), [Reference 2](https://genai.owasp.org/) | mapping an entire business process or implementing generic policy hooks; hand off to `agentic-workflows` or `agent-hooks-policy`. |
| `agent-sandbox-engineering` | [Reference 1](https://developers.openai.com/api/docs/guides/agents/sandboxes), [Reference 2](https://developers.openai.com/api/docs/guides/agents-api/environments/security) | designing general infrastructure or model tool policy; hand off to `kubernetes-operations` or `agent-hooks-policy`. |
| `agent-background-execution` | [Reference 1](https://developers.openai.com/api/docs/guides/background), [Reference 2](https://docs.langchain.com/oss/python/langgraph/durable-execution) | persisting individual graph checkpoints or ordinary batch inference; hand off to `agent-checkpoint-engineering` or `llm-batch-processing`. |
| `computer-use-agent-engineering` | [Reference 1](https://developers.openai.com/api/docs/guides/tools-computer-use), [Reference 2](https://genai.owasp.org/) | writing ordinary browser test automation or generic agent sandboxing; hand off to `playwright-testing` or `agent-sandbox-engineering`. |
| `mcp-authorization-engineering` | [Reference 1](https://modelcontextprotocol.org/docs/2026-07-28/tutorials/security/authorization), [Reference 2](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2026-07-28/basic/authorization/security-considerations.mdx) | implementing MCP tool schemas or generic application login; hand off to `mcp-engineering` or `authentication-sso`. |
| `a2a-conformance-testing` | [Reference 1](https://github.com/a2aproject/A2A/blob/main/docs/specification.md), [Reference 2](https://a2a-protocol.org/v0.3.0/specification/) | designing remote agent communication from scratch; hand off to `a2a-agent-communication` or `agent-evaluation`. |
| `agent-skills-engineering` | [Reference 1](https://agentskills.io/home), [Reference 2](https://github.com/agentskills/agentskills) | planning a product feature or configuring agent prompts alone; hand off to `task-breakdown` or `prompt-engineering`. |

### ai-evaluation-engineering

| Skill | Research sources | Distinct routing boundary |
|---|---|---|
| `llm-evaluation-engineering` | [Reference 1](https://developers.openai.com/api/docs/guides/evaluation-best-practices), [Reference 2](https://www.promptfoo.dev/docs/configuration/expected-outputs/) | scoring retrieval grounding or multi-step tool trajectories; hand off to `rag-evaluation` or `agent-evaluation`. |
| `ai-evaluation-datasets` | [Reference 1](https://mlflow.org/docs/latest/genai/datasets/), [Reference 2](https://developers.openai.com/api/docs/guides/evaluation-best-practices) | implementing scoring logic or production monitoring; hand off to `llm-as-judge-engineering` or `ai-online-evaluation`. |
| `llm-as-judge-engineering` | [Reference 1](https://www.promptfoo.dev/docs/configuration/expected-outputs/), [Reference 2](https://mlflow.org/docs/latest/genai/datasets/) | writing dataset cases or evaluating retrieval metrics directly; hand off to `ai-evaluation-datasets` or `rag-evaluation`. |
| `ai-red-team-testing` | [Reference 1](https://owasp.github.io/DevSecOpsGuideline/2-Process/2-4-Test/2-4-6-AI-LLM-Application-Security-Testing/), [Reference 2](https://www.promptfoo.dev/docs/configuration/expected-outputs/) | implementing prompt injection prevention or generic web penetration testing; hand off to `prompt-injection-defense` or `api-security-review`. |
| `ai-online-evaluation` | [Reference 1](https://mlflow.org/docs/latest/genai/tracing/prod-tracing/), [Reference 2](https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/security) | instrumenting token traces or building offline regression datasets; hand off to `genai-observability` or `ai-evaluation-datasets`. |
| `multimodal-ai-evaluation` | [Reference 1](https://developers.openai.com/api/docs/guides/evaluation-best-practices), [Reference 2](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept-layout) | implementing multimodal applications or text-only model evaluation; hand off to `multimodal-ai-engineering` or `llm-evaluation-engineering`. |

### llmops-engineering

| Skill | Research sources | Distinct routing boundary |
|---|---|---|
| `llm-inference-serving` | [Reference 1](https://docs.vllm.ai/en/latest/serving/parallelism_scaling/), [Reference 2](https://huggingface.co/docs/transformers/main/en/serving) | quantizing model weights or designing general cluster infrastructure; hand off to `llm-quantization-engineering` or `kubernetes-cluster-lifecycle`. |
| `llm-quantization-engineering` | [Reference 1](https://huggingface.co/docs/transformers/en/quantization/overview), [Reference 2](https://huggingface.co/docs/transformers/en/quantization/selecting) | training adapters or deploying general serving topology; hand off to `llm-fine-tuning` or `llm-inference-serving`. |
| `llm-fine-tuning` | [Reference 1](https://huggingface.co/docs/transformers/peft), [Reference 2](https://developers.openai.com/api/docs/guides/evaluation-best-practices) | changing prompts or choosing quantized inference weights; hand off to `prompt-engineering` or `llm-quantization-engineering`. |
| `llm-gateway-engineering` | [Reference 1](https://developers.openai.com/api/docs/guides/rate-limits), [Reference 2](https://opentelemetry.io/docs/specs/semconv/gen-ai/) | choosing model tiers or integrating an individual provider SDK; hand off to `llm-model-routing` or `llm-api-integration`. |
| `llm-batch-processing` | [Reference 1](https://developers.openai.com/api/docs/guides/batch), [Reference 2](https://developers.openai.com/api/docs/guides/rate-limits) | running multi-step asynchronous agent tasks or generic data pipelines; hand off to `agent-background-execution` or `batch-etl-elt`. |
| `llm-release-engineering` | [Reference 1](https://mlflow.org/docs/latest/genai/prompt-version-mgmt/prompt-registry/), [Reference 2](https://mlflow.org/docs/latest/genai/tracing/prod-tracing/) | building generic CI pipelines or authoring prompt versions; hand off to `ci-cd-pipeline-engineering` or `prompt-engineering`. |

### ai-safety-governance

| Skill | Research sources | Distinct routing boundary |
|---|---|---|
| `prompt-injection-defense` | [Reference 1](https://genai.owasp.org/llm2026/llm012026-prompt-injection/), [Reference 2](https://genai.owasp.org/llm2026/llm032026-excessive-agency/) | running adversarial evaluations or general tool authorization policy; hand off to `ai-red-team-testing` or `agent-hooks-policy`. |
| `ai-privacy-engineering` | [Reference 1](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence), [Reference 2](https://docs.cloud.google.com/model-armor/overview) | implementing general encryption or dataset cataloging; hand off to `cryptography-key-management` or `data-governance-catalog`. |
| `ai-content-safety` | [Reference 1](https://docs.cloud.google.com/model-armor/overview), [Reference 2](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence) | validating JSON output or reviewing general AI governance; hand off to `llm-guardrails` or `ai-governance-engineering`. |
| `ai-governance-engineering` | [Reference 1](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence), [Reference 2](https://genai.owasp.org/) | implementing runtime guardrails or artifact provenance checks; hand off to `llm-guardrails` or `ai-supply-chain-security`. |

## Validation and limitations

The structural fixtures contain two positive and two negative prompts per new skill. They verify catalog consistency and routing coverage, not actual model accuracy. Run the repository tests, compare baseline checksums, and test dry-run, pack installation, overlap filters and preservation of customized legacy skills. Evaluate real models, tools, provider SDKs and workloads only under separately authorized conditions; no live inference, security testing, GPU benchmarks or behavioral evaluation is claimed.
