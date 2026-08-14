# Phase 3 — Chunking Deep Dive

**Difficulty:** ⭐⭐⭐  
**Status log:** [out.md](./out.md)  
**Previous:** [Phase 2](../phase-02-document-ingestion/task.md) · **Next:** [Phase 4](../phase-04-retrieval-engineering/task.md)

This deserves an entire phase. Do not just learn `RecursiveCharacterTextSplitter`. Understand **why chunking exists**.

## Learn — Why chunking exists

- [ ] Context window limits
- [ ] Retrieval granularity (too big = noisy, too small = missing context)
- [ ] Embedding quality vs chunk size
- [ ] Overlap: what it fixes and what it costs

Write the "why" in [out.md](./out.md).

## Learn — Strategies

### Fixed-size chunking

```text
500 tokens
100 overlap
```

### Sentence chunking

```text
sentence
sentence
sentence
```

### Paragraph chunking

### Semantic chunking

### Hierarchical chunking

```text
Document
 ├── Chapter
 │    ├── Section
 │    │    ├── Paragraph
 │    │    └── Paragraph
 │    └── Section
 └── Chapter
```

### Parent-child retrieval

Store:

```text
Parent document
      ↓
small child chunks
```

Search children but return parent context. Extremely useful for large documents.

- [ ] Fixed-size
- [ ] Sentence
- [ ] Paragraph
- [ ] Semantic
- [ ] Hierarchical
- [ ] Parent-child

## Learn — Metadata

Every chunk should potentially contain:

```json
{
  "documentId": "...",
  "chunkId": "...",
  "page": 12,
  "section": "Payment Terms",
  "documentVersion": 3,
  "source": "contract.pdf"
}
```

- [ ] Decide required vs optional metadata fields
- [ ] Attach metadata at chunk time, not as an afterthought

## Build

Create your own `ChunkingEngine` with multiple strategies. Then compare retrieval quality.

- [ ] `ChunkingEngine` with pluggable strategies
- [ ] Same corpus chunked with at least 3 strategies
- [ ] Same queries run against each strategy
- [ ] Compare retrieval quality in [out.md](./out.md)

## Interview question to be able to answer

> How do you decide chunk size and overlap?

## Exit criteria

- You can explain why chunking exists without naming a library
- `ChunkingEngine` has multiple strategies
- Retrieval comparison is written in [out.md](./out.md)
