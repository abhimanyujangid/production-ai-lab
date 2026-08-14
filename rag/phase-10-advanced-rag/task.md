# Phase 10 — Advanced RAG

**Difficulty:** ⭐⭐⭐⭐⭐  
**Status log:** [out.md](./out.md)  
**Previous:** [Phase 9](../phase-09-production-architecture/task.md) · **Next:** [Capstone](../capstone-public-production-rag/task.md)

Only after everything above. Do **not** start here. A lot of developers learn Agentic RAG before understanding basic retrieval. That is backwards.

## Learn / build (in this order)

### Query rewriting

```text
User query
 ↓
LLM
 ↓
better search query
```

- [ ] Implement query rewriting
- [ ] Compare raw query vs rewritten query retrieval in [out.md](./out.md)

### Multi-query retrieval

```text
question
 ↓
query 1
query 2
query 3
 ↓
retrieve
 ↓
merge
```

- [ ] Generate multiple queries
- [ ] Retrieve and merge (dedupe)

### HyDE

Hypothetical document embedding.

- [ ] Generate a hypothetical answer, embed that, search with it
- [ ] Note when it helps and when it invents the wrong neighborhood

### Parent-child retrieval

Already in Phase 3. Wire it into the production retriever if you have not.

- [ ] Search children, return parent context, in the live pipeline

### Contextual compression

Retrieve large context → compress relevant portions.

- [ ] Compress before the generator
- [ ] Check faithfulness does not drop

### Graph RAG

```text
Entity
 ↓
relationship
 ↓
graph
 ↓
retrieval
```

- [ ] Understand when graph retrieval beats chunk retrieval
- [ ] Prototype only if your corpus has real entities and relations worth the cost

### Agentic RAG

```text
Question
 ↓
Agent
 ├── search
 ├── search again
 ├── calculate
 ├── verify
 └── answer
```

- [ ] Only after the above
- [ ] Bound tools, loops, and cost
- [ ] Compare against single-shot RAG on the eval set from Phase 8

## Interview question to be able to answer

> When would you use hybrid search, reranking, query rewriting, Graph RAG, or agentic RAG?

Do not answer "always use the most advanced one."

## Exit criteria

- Query rewriting and multi-query are implemented and measured
- You can say when you would *not* use Graph RAG or an agent
- [out.md](./out.md) has a decision table, not just definitions
