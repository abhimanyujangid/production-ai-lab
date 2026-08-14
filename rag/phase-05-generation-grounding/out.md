# Phase 5 — Output

**Tasks:** [task.md](./task.md)  
**Connects to:** Phase 5 generation, grounding, citations, `answer()`  
**Previous:** [Phase 4 out.md](../phase-04-retrieval-engineering/out.md) · **Next:** [Phase 6 out.md](../phase-06-large-pdf-engineering/out.md)

---

## Progress

- [ ] Generation concepts answered
- [ ] `answer()` returns answer + sources
- [ ] Token budgeting and refusal behavior working
- [ ] Wrong-answer debug writeup done

---

## Concept notes

Map 1:1 to the Learn checklist in [task.md](./task.md).

### System prompt

>

### Context injection

>

### Context window

>

### Token budgeting

>

### Answer grounding

>

### Citations

>

### Refusal behavior

>

### Hallucination

>

### Temperature

>

### Structured output

>

Reminder from task.md: `"Answer only from context"` is **not** a security boundary. Phase 7 attacks this.

---

## `answer()` contract

```json
{
  "answer": "",
  "sources": [
    {
      "document": "",
      "page": null
    }
  ]
}
```

How citations are attached to chunks:

>

When I refuse:

>

Example good response:

```json
{}
```

Example refusal:

```json
{}
```

---

## Prompt construction

System vs user vs retrieved context — how I separate them:

>

Token budget rules:

>

---

## Interview answer

### The LLM gives a wrong answer. How do you determine whether the problem is retrieval or generation?

Write a real example from your system:

| Check | What I looked at | Result |
| ----- | ---------------- | ------ |
| Was the right chunk retrieved? | | |
| Was it in the prompt? | | |
| Did the model ignore it? | | |
| Did the model invent a citation? | | |

Conclusion (retrieval vs generation vs both):

>

---

## Exit criteria

- [ ] `answer()` returns answer + sources
- [ ] I can explain grounding, citations, token budgeting, and refusal
- [ ] Wrong-answer debug writeup is filled in

**Ready for Phase 6?** Yes / No
