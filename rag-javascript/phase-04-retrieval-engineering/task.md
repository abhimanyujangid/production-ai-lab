# Phase 4 — Retrieval Engineering

**Difficulty:** ⭐⭐⭐½  
**Status log:** [out.md](./out.md)  
**Previous:** [Phase 3](../phase-03-chunking/task.md) · **Next:** [Phase 5](../phase-05-generation-grounding/task.md)

This is where RAG becomes serious.

## Basic vs production

Basic RAG:

```text
query → vector search → LLM
```

Production RAG:

```text
query
 ↓
query preprocessing
 ↓
query rewriting
 ↓
hybrid retrieval
 ↓
metadata filtering
 ↓
reranking
 ↓
context selection
 ↓
LLM
```

## Learn

### 1. Dense retrieval

Semantic vector search.

- [ ] When it works
- [ ] When it fails (exact IDs, codes, section numbers, rare tokens)

### 2. Sparse retrieval

BM25 / keyword search.

Example: user asks `What is section 4.2.7?` — vector search may perform badly; keyword search is better.

- [ ] PostgreSQL full-text or BM25-style search
- [ ] A query where sparse beats dense, written in [out.md](./out.md)

### 3. Hybrid search

```text
             Query
               │
       ┌───────┴───────┐
       ▼               ▼
 Vector Search      BM25
       │               │
       └───────┬───────┘
               ▼
          merge results
```

- [ ] Run dense and sparse in parallel
- [ ] Merge (RRF or weighted score)
- [ ] Metadata filtering before or after merge — know why you chose

### 4. Reranking

```text
Top 50 candidates
        ↓
   reranker
        ↓
Top 5
```

Understand why:

```text
retrieve 50
rerank 50
send 5
```

can be much better than:

```text
retrieve 5
send 5
```

- [ ] Retrieve a large candidate set
- [ ] Rerank
- [ ] Send a small set to the LLM
- [ ] Compare retrieve-5-send-5 vs retrieve-50-rerank-send-5 in [out.md](./out.md)

## Build

- [ ] Query preprocessing
- [ ] Dense retrieval
- [ ] Sparse retrieval (BM25 / FTS)
- [ ] Hybrid merge
- [ ] Metadata filters
- [ ] Reranker
- [ ] Context selection

## Interview questions to be able to answer

- Why can semantic search fail?
- When would BM25 outperform vector search?
- Why retrieve 50 and rerank to 5?

## Exit criteria

- Hybrid search + reranking is working
- You have at least one query where sparse beats dense
- Rerank experiment is written in [out.md](./out.md)
