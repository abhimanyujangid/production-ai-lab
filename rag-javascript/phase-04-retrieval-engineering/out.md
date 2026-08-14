# Phase 4 — Output

**Tasks:** [task.md](./task.md)  
**Connects to:** Phase 4 dense / sparse / hybrid / rerank, production retrieval pipeline  
**Previous:** [Phase 3 out.md](../phase-03-chunking/out.md) · **Next:** [Phase 5 out.md](../phase-05-generation-grounding/out.md)

---

## Progress

- [ ] Dense retrieval notes
- [ ] Sparse retrieval working
- [ ] Hybrid merge working
- [ ] Rerank experiment recorded

---

## Dense retrieval

When it works:

>

When it fails:

>

---

## Sparse retrieval (BM25 / keyword)

How I implemented it:

>

### Query where sparse beats dense

Query:

>

Why vector search failed:

>

Why keyword search won:

>

---

## Hybrid search

Merge strategy (RRF / weighted / other):

>

Metadata filtering — before or after merge, and why:

>

Pipeline I actually run:

```text
query → … 
```

---

## Reranking experiment

| Approach | Candidates in | Sent to LLM | Answer quality | Notes |
| -------- | ------------- | ----------- | -------------- | ----- |
| retrieve 5 → send 5 | 5 | 5 | | |
| retrieve 50 → rerank → send 5 | 50 | 5 | | |

Why retrieve-50-rerank-send-5 can be better:

>

Cost / latency tradeoff:

>

---

## Build notes

| Stage | Implemented? | Notes |
| ----- | ------------ | ----- |
| Query preprocessing | | |
| Query rewriting (light) | | |
| Dense retrieval | | |
| Sparse retrieval | | |
| Hybrid merge | | |
| Metadata filtering | | |
| Reranking | | |
| Context selection | | |

---

## Interview answers

### Why can semantic search fail?

>

### When would BM25 outperform vector search?

>

### Why retrieve 50 and rerank to 5?

>

---

## Exit criteria

- [ ] Hybrid search + reranking is working
- [ ] I have at least one query where sparse beats dense
- [ ] Rerank experiment table is filled in

**Ready for Phase 5?** Yes / No
