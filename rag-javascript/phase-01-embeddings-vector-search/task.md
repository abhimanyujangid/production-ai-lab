# Phase 1 — Embeddings + Vector Search

**Difficulty:** ⭐⭐  
**Status log:** [out.md](./out.md)  
**Previous:** [Phase 0](../phase-00-rag-fundamentals/task.md) · **Next:** [Phase 2](../phase-02-document-ingestion/task.md)

This is where you stop treating embeddings as magic.

## Learn — Embeddings

Understand:

```text
"text about cats"
        ↓
[0.021, -0.182, 0.733, ...]
```

- [ ] Embedding models
- [ ] Embedding dimensions
- [ ] Semantic similarity
- [ ] Cosine similarity
- [ ] Dot product
- [ ] Euclidean distance
- [ ] Normalization
- [ ] Similarity threshold

Understand the query path:

```text
Query
  ↓
Embedding
  ↓
Vector
  ↓
Compare against document vectors
  ↓
Top K
```

Write answers in [out.md](./out.md).

## Learn — Vector database

Learn conceptually:

- [ ] Pinecone
- [ ] pgvector
- [ ] Qdrant
- [ ] Weaviate

You do not need to master every vector DB.

**For this learning project use PostgreSQL + pgvector** — production engineers should understand what is actually happening rather than depending entirely on a managed vector DB.

## Build

Create:

```text
documents
chunks
embeddings
vectors
metadata
```

Then implement `search(query, topK)` yourself.

- [ ] PostgreSQL + pgvector running locally
- [ ] Schema for documents, chunks, embeddings, vectors, metadata
- [ ] Insert pipeline: document → chunks → embeddings → vectors
- [ ] `search(query, topK)` implemented by you (not a framework wrapper)
- [ ] Return chunk text + metadata + similarity score

## Important experiment

Take:

```text
"What is the refund policy?"
```

Compare:

```text
topK = 1
topK = 3
topK = 5
topK = 10
```

- [ ] Run the same query at each topK
- [ ] Record retrieved chunks and whether they help the answer
- [ ] Write why more context is not always better in [out.md](./out.md)

## Exit criteria

- You can explain cosine vs dot product vs Euclidean, and when normalization matters
- `search(query, topK)` works against pgvector
- topK experiment is written up in [out.md](./out.md)
