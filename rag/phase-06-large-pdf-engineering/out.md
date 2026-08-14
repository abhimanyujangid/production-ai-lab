# Phase 6 — Output

**Tasks:** [task.md](./task.md)  
**Connects to:** Phase 6 streaming, async ingest, BullMQ workers, failure recovery  
**Previous:** [Phase 5 out.md](../phase-05-generation-grounding/out.md) · **Next:** [Phase 7 out.md](../phase-07-rag-security/out.md)

---

## Progress

- [ ] Streaming parse (no full-file RAM load)
- [ ] Async ingestion + job status
- [ ] BullMQ workers by stage
- [ ] Partial-failure recovery proven

---

## Streaming

How I avoid loading the entire file into RAM:

>

Page batch size:

>

Memory observations (before vs after):

>

---

## Async ingestion

Job lifecycle I implemented:

```text
Upload → …
```

Job status fields:

>

Object storage (S3 / local):

>

---

## Queue / workers

| Worker | Queue name | Concurrency | Retry / backoff | DLQ |
| ------ | ---------- | ----------- | --------------- | --- |
| Parser | | | | |
| OCR | | | | |
| Chunk | | | | |
| Embedding | | | | |

Idempotency keys / resume strategy:

>

Partial failure handling:

>

---

## Failure drill

### Embedding generation fails halfway through ingestion

What I did:

>

What was already persisted:

>

How resume worked:

>

What would have been wrong if I had no idempotency:

>

---

## Scale notes (even if not fully load-tested)

10,000-page PDF approach:

>

1 million chunks approach:

>

---

## Interview answers

### How would you process a 10,000-page PDF without running out of memory?

>

### What happens if embedding generation fails halfway through ingestion?

>

### How would you process 1 million chunks?

>

---

## Exit criteria

- [ ] Upload is async; user is not blocked on full ingest
- [ ] Workers, retries, DLQ, idempotency are real
- [ ] Partial-failure recovery writeup is filled in

**Ready for Phase 7?** Yes / No
