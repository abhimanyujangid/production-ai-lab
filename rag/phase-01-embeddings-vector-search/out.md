# Phase 1 — Output

**Tasks:** [task.md](./task.md)  
**Connects to:** Phase 1 embedding math, pgvector schema, `search(query, topK)`, topK experiment  
**Previous:** [Phase 0 out.md](../phase-00-rag-fundamentals/out.md) · **Next:** [Phase 2 out.md](../phase-02-document-ingestion/out.md)

---

## Progress

- [ ] Embedding concepts answered
- [ ] Vector DB comparison notes written
- [ ] PostgreSQL + pgvector search implemented
- [ ] topK experiment recorded

---

## Embedding concepts

Map 1:1 to the Learn checklist in [task.md](./task.md).

### Embedding models

>

### Embedding dimensions

>

### Semantic similarity

>

### Cosine similarity

>

### Dot product

>

### Euclidean distance

>

### Normalization

>

### Similarity threshold

>

### Query → embedding → vector → compare → top K (walkthrough)

>

---

## Vector database notes

| DB | What it is | When I'd use it | What I still don't know |
| -- | ---------- | --------------- | ----------------------- |
| Pinecone | | | |
| pgvector | | | |
| Qdrant | | | |
| Weaviate | | | |

Why this project uses PostgreSQL + pgvector:

>

---

## Build notes

### Schema

```sql
-- paste your tables here
```

### `search(query, topK)`

How it works:

>

SQL / code notes:

>

### Sample search result

```json
{}
```

---

## Experiment — "What is the refund policy?"

| topK | Retrieved chunks (short) | Useful? | Noise / distraction |
| ---- | ------------------------ | ------- | ------------------- |
| 1 | | | |
| 3 | | | |
| 5 | | | |
| 10 | | | |

### Why more context is not always better

>

---

## Exit criteria

- [ ] I can explain cosine vs dot product vs Euclidean, and when normalization matters
- [ ] `search(query, topK)` works against pgvector
- [ ] topK experiment is filled in above

**Ready for Phase 2?** Yes / No
