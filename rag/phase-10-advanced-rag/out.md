# Phase 10 — Output

**Tasks:** [task.md](./task.md)  
**Connects to:** Phase 10 advanced techniques — use only after Phases 0–9. Decision table matters more than definitions.  
**Previous:** [Phase 9 out.md](../phase-09-production-architecture/out.md) · **Next:** [Capstone out.md](../capstone-public-production-rag/out.md)

---

## Progress

- [ ] Query rewriting measured
- [ ] Multi-query measured
- [ ] HyDE tried
- [ ] Parent-child in live pipeline
- [ ] Contextual compression tried
- [ ] Graph RAG: understood, prototyped only if justified
- [ ] Agentic RAG: bounded, compared to single-shot

---

## Query rewriting

Raw query:

>

Rewritten query:

>

Retrieval better / worse / mixed:

>

---

## Multi-query retrieval

Queries generated:

1.
2.
3.

Merge / dedupe strategy:

>

Result vs single query:

>

---

## HyDE

When it helped:

>

When it searched the wrong neighborhood:

>

---

## Parent-child (wired into production retriever)

>

---

## Contextual compression

Faithfulness before vs after:

>

Did compression drop evidence the model needed?

>

---

## Graph RAG

Does my corpus have entities/relations that justify this?

>

Prototype notes (or why I skipped a prototype):

>

---

## Agentic RAG

Tools the agent may call:

>

Loop / cost bounds:

>

Eval vs single-shot RAG (use Phase 8 dataset):

| | Single-shot | Agent |
| - | ----------- | ----- |
| Retrieval | | |
| Generation | | |
| Latency | | |
| Cost | | |

When I would still not use an agent:

>

---

## Decision table (interview)

When would I use each — and when I would not.

| Technique | I use it when | I skip it when |
| --------- | ------------- | -------------- |
| Hybrid search | | |
| Reranking | | |
| Query rewriting | | |
| Multi-query | | |
| HyDE | | |
| Parent-child | | |
| Contextual compression | | |
| Graph RAG | | |
| Agentic RAG | | |

### When would you use hybrid search, reranking, query rewriting, Graph RAG, or agentic RAG?

>

---

## Exit criteria

- [ ] Query rewriting and multi-query are implemented and measured
- [ ] I can say when I would *not* use Graph RAG or an agent
- [ ] Decision table is filled in

**Ready for capstone?** Yes / No
