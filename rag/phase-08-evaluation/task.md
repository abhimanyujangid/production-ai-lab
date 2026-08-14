# Phase 8 — RAG Evaluation

**Difficulty:** ⭐⭐⭐⭐½  
**Status log:** [out.md](./out.md)  
**Previous:** [Phase 7](../phase-07-rag-security/task.md) · **Next:** [Phase 9](../phase-09-production-architecture/task.md)

Most tutorials skip this. Production RAG needs measurement.

## Build a dataset

```text
question
expected answer
expected source
```

Example:

```json
{
  "question": "What is the cancellation fee?",
  "expectedAnswer": "10%",
  "expectedSource": "policy.pdf:page 12"
}
```

- [ ] Golden set of questions with expected answer + expected source
- [ ] Cover easy retrieval, hard retrieval, and "not in corpus" cases
- [ ] Version the dataset so scores are comparable over time

## Measure — Retrieval

- [ ] Recall@K
- [ ] Precision@K
- [ ] MRR
- [ ] nDCG

## Measure — Generation

- [ ] Faithfulness
- [ ] Answer relevance
- [ ] Context relevance
- [ ] Citation accuracy

## The distinction that matters in interviews

```text
Bad retrieval
      ↓
Bad context
      ↓
Bad answer
```

versus:

```text
Good retrieval
      ↓
Bad prompting
      ↓
Bad answer
```

- [ ] For at least 5 failures, label retrieval vs generation vs both
- [ ] Write the labels in [out.md](./out.md)

## Build

- [ ] Eval runner that hits your real pipeline
- [ ] Retrieval metrics
- [ ] Generation metrics
- [ ] A report you can re-run after changing chunking / retrieval / prompts

## Interview question to be able to answer

> How do you know your RAG system is actually improving?

## Exit criteria

- Golden dataset exists and is versioned
- You can report retrieval and generation scores separately
- You can point to a failure and say whether it was retrieval or generation
