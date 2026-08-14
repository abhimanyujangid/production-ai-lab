# Capstone — Public Production RAG

**Difficulty:** ⭐⭐⭐⭐⭐  
**Status log:** [out.md](./out.md)  
**Previous:** [Phase 10](../phase-10-advanced-rag/task.md)  
**Roadmap home:** [README](../README.md)

This is the project to build. It is not a new phase of theory — it is Phases 0–10 running as one public system.

## Target

```text
                    PUBLIC RAG
                        │
        ┌───────────────┴────────────────┐
        │                                │
    Documents                         Users
        │                                │
        ▼                                ▼
 Object Storage                      Query API
        │                                │
        ▼                                ▼
     Queue                         Rate Limiter
        │                                │
        ▼                                ▼
   PDF Pipeline                    Query Rewrite
        │                                │
        ├── Parser                       ▼
        ├── OCR                       Hybrid Search
        ├── Chunking                      │
        └── Metadata                      ▼
                │                      Reranker
                ▼                         │
             Embedding                    ▼
                │                    Context Builder
                ▼                         │
           Vector DB                      ▼
                                   Prompt + LLM
                                         │
                                         ▼
                                  Answer + Citation
```

## Build checklist (maps to earlier phases)

### Documents path — Phases 2, 3, 6, 7, 9

- [ ] Object storage for uploads
- [ ] Queue + workers (parser, OCR, chunk, embed)
- [ ] Streaming / batched PDF ingest
- [ ] Metadata on every chunk
- [ ] Untrusted PDF controls (type, size, sandbox, resource limits)

### Users path — Phases 1, 4, 5, 7, 10

- [ ] Query API
- [ ] Rate limiter
- [ ] Query rewrite
- [ ] Hybrid search (vector + BM25)
- [ ] Reranker
- [ ] Context builder
- [ ] Prompt + LLM
- [ ] Answer + citation

### Cross-cutting — Phases 7, 8, 9

- [ ] Prompt injection / indirect injection defenses
- [ ] Denial-of-wallet controls (rate, budget, tokens, cache, model routing)
- [ ] Eval suite from Phase 8 still green (or regressions explained)
- [ ] OpenTelemetry on both paths

## Stack (from the roadmap)

- TypeScript, Node.js
- Fastify or NestJS
- PostgreSQL + pgvector
- PostgreSQL full-text / BM25-style + pgvector
- Redis + BullMQ
- S3
- LLM API (do not train models)
- OpenTelemetry, structured logging, metrics, tracing
- PDF: more than one parser approach
- OCR: Tesseract, cloud OCR, or vision models — know the tradeoff

## Public does not mean unprotected

Re-read [Phase 7](../phase-07-rag-security/task.md) before you expose anything.

## Interview bar (answer from this system)

Use [out.md](./out.md). You should answer from *this* capstone, not from memory of a tutorial:

- Explain the complete lifecycle of a PDF in a RAG system
- How do you decide chunk size and overlap?
- Why can semantic search fail?
- When would BM25 outperform vector search?
- Why retrieve 50 and rerank to 5?
- How would you process a 10,000-page PDF without running out of memory?
- What happens if embedding generation fails halfway through ingestion?
- How would you process 1 million chunks?
- How do you defend against indirect prompt injection in RAG?
- How do you prevent someone from generating a huge LLM bill?
- How would you safely process an untrusted PDF?
- How do you know your RAG system is actually improving?
- The LLM gives a wrong answer. How do you determine whether the problem is retrieval or generation?
- When would you use hybrid search, reranking, query rewriting, Graph RAG, or agentic RAG?

## Exit criteria

- Public query path and document ingest path both work
- Attacks from Phase 7 have defenses in the running system
- Eval from Phase 8 can be re-run
- Interview answers in [out.md](./out.md) are written from this project
