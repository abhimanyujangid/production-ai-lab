# Phase 5 — Generation + Grounding

**Difficulty:** ⭐⭐⭐½  
**Status log:** [out.md](./out.md)  
**Previous:** [Phase 4](../phase-04-retrieval-engineering/task.md) · **Next:** [Phase 6](../phase-06-large-pdf-engineering/task.md)

Now understand the LLM side.

## Learn

- [ ] System prompt
- [ ] Context injection
- [ ] Context window
- [ ] Token budgeting
- [ ] Answer grounding
- [ ] Citations
- [ ] Refusal behavior
- [ ] Hallucination
- [ ] Temperature
- [ ] Structured output

Write how each one shows up in your pipeline in [out.md](./out.md).

## Pipeline

```text
Question
   ↓
Retrieve
   ↓
Rerank
   ↓
Context selection
   ↓
Prompt construction
   ↓
LLM
   ↓
Answer + citations
```

## Build

Implement `answer()` that returns:

```json
{
  "answer": "...",
  "sources": [
    {
      "document": "manual.pdf",
      "page": 42
    }
  ]
}
```

- [ ] `answer()` with structured output
- [ ] Citations tied to retrieved chunks (document + page)
- [ ] Token budget so context cannot blow the window
- [ ] Refusal when context is insufficient
- [ ] Temperature / sampling choices documented

## Important

Do not blindly trust:

```text
"Answer only from context"
```

That is **not a security boundary**. Phase 7 covers attacks.

## Interview question to be able to answer

> The LLM gives a wrong answer. How do you determine whether the problem is retrieval or generation?

## Exit criteria

- `answer()` returns answer + sources
- You can explain grounding, citations, token budgeting, and refusal
- [out.md](./out.md) has a wrong-answer debug writeup
