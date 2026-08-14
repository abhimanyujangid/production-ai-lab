# Phase 3 — Output

**Tasks:** [task.md](./task.md)  
**Connects to:** Phase 3 chunking strategies, metadata, `ChunkingEngine`, retrieval comparison  
**Previous:** [Phase 2 out.md](../phase-02-document-ingestion/out.md) · **Next:** [Phase 4 out.md](../phase-04-retrieval-engineering/out.md)

---

## Progress

- [ ] Why-chunking written
- [ ] All strategies implemented or at least prototyped
- [ ] Metadata schema decided
- [ ] Retrieval quality compared across strategies

---

## Why chunking exists

>

### Context window

>

### Retrieval granularity

>

### Embedding quality vs chunk size

>

### Overlap — what it fixes and what it costs

>

---

## Strategy notes

Map 1:1 to [task.md](./task.md).

| Strategy | How I implemented it | When it wins | When it fails |
| -------- | -------------------- | ------------ | ------------- |
| Fixed-size (e.g. 500 / 100 overlap) | | | |
| Sentence | | | |
| Paragraph | | | |
| Semantic | | | |
| Hierarchical | | | |
| Parent-child | | | |

### Parent-child specifically

How search-children / return-parent works in my code:

>

---

## Chunk metadata schema

```json
{
  "documentId": "",
  "chunkId": "",
  "page": null,
  "section": "",
  "documentVersion": null,
  "source": ""
}
```

Required vs optional:

>

---

## Build — ChunkingEngine

API:

```ts
// paste the public interface
```

Implementation notes:

>

---

## Retrieval comparison

Same corpus, same queries, different strategies.

| Query | Fixed-size | Sentence / paragraph | Semantic | Parent-child | Winner |
| ----- | ---------- | -------------------- | -------- | ------------ | ------ |
| | | | | | |

What I learned:

>

---

## Interview answer

### How do you decide chunk size and overlap?

>

---

## Exit criteria

- [ ] I can explain why chunking exists without naming a library
- [ ] `ChunkingEngine` has multiple strategies
- [ ] Retrieval comparison table is filled in

**Ready for Phase 4?** Yes / No
