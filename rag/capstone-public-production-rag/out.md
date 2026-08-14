# Capstone — Output

**Tasks:** [task.md](./task.md)  
**Connects to:** every phase. This log is the final evidence that the roadmap is a system, not a reading list.  
**Previous:** [Phase 10 out.md](../phase-10-advanced-rag/out.md) · **Home:** [README](../README.md)

Pull forward notes from earlier `out.md` files. Prefer what the capstone actually does today.

---

## Progress

- [ ] Document ingest path live
- [ ] User query path live
- [ ] Phase 7 defenses in the running system
- [ ] Phase 8 eval re-run
- [ ] Interview answers written from this project

---

## What shipped

Repo / deploy:

>

Public URL (if any):

>

---

## Documents path (maps to Phases 2, 3, 6, 7, 9)

| Piece | Phase | Done? | Where in code / infra |
| ----- | ----- | ----- | --------------------- |
| Object storage | 6, 9 | | |
| Queue + workers | 6, 9 | | |
| Streaming / batched PDF | 6 | | |
| Chunk metadata | 3 | | |
| Untrusted PDF controls | 7 | | |

Ingest notes:

>

---

## Users path (maps to Phases 1, 4, 5, 7, 10)

| Piece | Phase | Done? | Where in code / infra |
| ----- | ----- | ----- | --------------------- |
| Query API | 9 | | |
| Rate limiter | 7 | | |
| Query rewrite | 10 | | |
| Hybrid search | 4 | | |
| Reranker | 4 | | |
| Context builder | 5 | | |
| Prompt + LLM | 5 | | |
| Answer + citation | 5 | | |

Query notes:

>

---

## Cross-cutting (maps to Phases 7, 8, 9)

| Piece | Done? | Evidence |
| ----- | ----- | -------- |
| Indirect prompt injection defense | | |
| Denial-of-wallet controls | | |
| Eval suite re-run | | |
| Traces on query + upload | | |

Eval scores (from Phase 8 dataset):

| Metric | Score |
| ------ | ----- |
| Recall@K | |
| Precision@K | |
| Faithfulness | |
| Citation accuracy | |

---

## Architecture as running

```text
paste the real diagram / request flow
```

Gaps vs [task.md](./task.md) target:

>

---

## Interview answers (from this system)

Copy is fine if an earlier `out.md` is still true. Update if the capstone changed the answer.

### Explain the complete lifecycle of a PDF in a RAG system

>

### How do you decide chunk size and overlap?

>

### Why can semantic search fail?

>

### When would BM25 outperform vector search?

>

### Why retrieve 50 and rerank to 5?

>

### How would you process a 10,000-page PDF without running out of memory?

>

### What happens if embedding generation fails halfway through ingestion?

>

### How would you process 1 million chunks?

>

### How do you defend against indirect prompt injection in RAG?

>

### How do you prevent someone from generating a huge LLM bill?

>

### How would you safely process an untrusted PDF?

>

### How do you know your RAG system is actually improving?

>

### The LLM gives a wrong answer. How do you determine whether the problem is retrieval or generation?

>

### When would you use hybrid search, reranking, query rewriting, Graph RAG, or agentic RAG?

>

---

## Exit criteria

- [ ] Public query path and document ingest path both work
- [ ] Phase 7 defenses are in the running system
- [ ] Phase 8 eval can be re-run
- [ ] Interview answers above are written from this project

**Roadmap complete?** Yes / No
