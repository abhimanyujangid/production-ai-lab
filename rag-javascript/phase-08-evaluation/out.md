# Phase 8 — Output

**Tasks:** [task.md](./task.md)  
**Connects to:** Phase 8 golden set, retrieval metrics, generation metrics, retrieval-vs-generation failures  
**Previous:** [Phase 7 out.md](../phase-07-rag-security/out.md) · **Next:** [Phase 9 out.md](../phase-09-production-architecture/out.md)

---

## Progress

- [ ] Golden dataset created
- [ ] Retrieval metrics running
- [ ] Generation metrics running
- [ ] Failures labeled retrieval vs generation

---

## Dataset

Location / filename:

>

Version:

>

Size:

>

Coverage (easy / hard / not-in-corpus):

>

Example item:

```json
{
  "question": "",
  "expectedAnswer": "",
  "expectedSource": ""
}
```

---

## Retrieval metrics

| Metric | K | Score | Notes |
| ------ | - | ----- | ----- |
| Recall@K | | | |
| Precision@K | | | |
| MRR | | | |
| nDCG | | | |

How I implemented each:

>

---

## Generation metrics

| Metric | Score | How I scored it |
| ------ | ----- | --------------- |
| Faithfulness | | |
| Answer relevance | | |
| Context relevance | | |
| Citation accuracy | | |

---

## Retrieval vs generation failures

Map 1:1 to the distinction in [task.md](./task.md). Label at least 5.

| # | Question | Wrong because | Retrieval? | Generation? | Evidence |
| - | -------- | ------------- | ---------- | ----------- | -------- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

What this taught me:

>

---

## Before / after a change

Change I made (chunking / hybrid / rerank / prompt):

>

| | Retrieval | Generation |
| - | --------- | ---------- |
| Before | | |
| After | | |

Did the system actually improve?

>

---

## Interview answer

### How do you know your RAG system is actually improving?

>

---

## Exit criteria

- [ ] Golden dataset exists and is versioned
- [ ] I can report retrieval and generation scores separately
- [ ] I can point to a failure and say whether it was retrieval or generation

**Ready for Phase 9?** Yes / No
