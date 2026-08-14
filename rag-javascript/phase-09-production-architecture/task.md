# Phase 9 — Production Architecture

**Difficulty:** ⭐⭐⭐⭐⭐  
**Status log:** [out.md](./out.md)  
**Previous:** [Phase 8](../phase-08-evaluation/task.md) · **Next:** [Phase 10](../phase-10-advanced-rag/task.md)

Now build the serious system.

## Target architecture

```text
                         INTERNET
                            │
                            ▼
                       API Gateway
                            │
                  ┌─────────┴─────────┐
                  │                   │
             Query API          Upload API
                  │                   │
                  ▼                   ▼
          Query Processing       Object Storage
                  │                   │
                  │                   ▼
                  │              Queue
                  │                   │
                  │              ┌────┴────┐
                  │              ▼         ▼
                  │           Parser      OCR
                  │              │         │
                  │              └────┬────┘
                  │                   ▼
                  │                Chunker
                  │                   │
                  │                   ▼
                  │               Embedding
                  │                   │
                  │                   ▼
                  │              Vector DB
                  │
                  ▼
              Retriever
                  │
          ┌───────┴────────┐
          ▼                ▼
       Vector             BM25
          │                │
          └───────┬────────┘
                  ▼
               Reranker
                  │
                  ▼
             Context Builder
                  │
                  ▼
                  LLM
                  │
                  ▼
            Answer + Sources
```

## Build — pull phases 0–8 into this shape

- [ ] API gateway in front of Query API + Upload API
- [ ] Query path: processing → retriever (vector + BM25) → reranker → context builder → LLM → answer + sources
- [ ] Upload path: object storage → queue → parser / OCR → chunker → embedding → vector DB
- [ ] Fastify (or NestJS) + TypeScript
- [ ] PostgreSQL + pgvector
- [ ] Redis + BullMQ
- [ ] S3 (or compatible)
- [ ] OpenTelemetry: logs, metrics, traces

## Observability (required, not optional)

- [ ] Structured logging on ingest and query
- [ ] Metrics: latency, error rate, tokens, queue depth, cost proxies
- [ ] Traces that follow a question from API → retrieve → LLM
- [ ] Traces that follow an upload from API → workers → vector write

## Interview questions to be able to answer

- Explain the complete lifecycle of a PDF in a RAG system.
- How would you process 1 million chunks? (architecture answer, not just worker config)

## Exit criteria

- Architecture diagram matches what you actually run (note any gaps)
- Query and upload paths are separate
- You can show a trace for one question and one upload
- [out.md](./out.md) has the PDF lifecycle written from your system
