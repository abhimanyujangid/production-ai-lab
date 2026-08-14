# Phase 9 — Output

**Tasks:** [task.md](./task.md)  
**Connects to:** Phase 9 production architecture — Query API vs Upload API, observability, PDF lifecycle  
**Previous:** [Phase 8 out.md](../phase-08-evaluation/out.md) · **Next:** [Phase 10 out.md](../phase-10-advanced-rag/out.md)

---

## Progress

- [ ] Query path live
- [ ] Upload path live
- [ ] Observability (logs, metrics, traces)
- [ ] PDF lifecycle written from the running system

---

## What I actually run vs the target diagram

| Box in [task.md](./task.md) | In my system? | Notes / gaps |
| --------------------------- | ------------- | ------------ |
| API Gateway | | |
| Query API | | |
| Upload API | | |
| Query processing | | |
| Object storage | | |
| Queue | | |
| Parser | | |
| OCR | | |
| Chunker | | |
| Embedding | | |
| Vector DB | | |
| Retriever (vector) | | |
| Retriever (BM25) | | |
| Reranker | | |
| Context builder | | |
| LLM | | |
| Answer + sources | | |

---

## Stack in this phase

| Area | Choice | Why |
| ---- | ------ | --- |
| API | Fastify / NestJS | |
| DB | PostgreSQL + pgvector | |
| Queue | Redis + BullMQ | |
| Storage | S3 | |
| LLM | | |
| Observability | OpenTelemetry | |

---

## Query path (as implemented)

```text
INTERNET → …
```

Example trace id:

>

---

## Upload path (as implemented)

```text
INTERNET → …
```

Example trace id:

>

---

## Observability

| Signal | What I emit | Where I look |
| ------ | ----------- | ------------ |
| Logs | | |
| Metrics | | |
| Traces | | |

Metrics I care about:

- Latency:
- Error rate:
- Tokens:
- Queue depth:
- Cost proxy:

---

## Interview answers

### Explain the complete lifecycle of a PDF in a RAG system

Write this from *your* architecture, not a blog post:

>

### How would you process 1 million chunks?

>

---

## Exit criteria

- [ ] Diagram matches what I run, with gaps listed
- [ ] Query and upload paths are separate
- [ ] I can show a trace for one question and one upload
- [ ] PDF lifecycle is written above

**Ready for Phase 10?** Yes / No
