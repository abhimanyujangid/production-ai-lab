# Phase 6 — Large PDF Engineering

**Difficulty:** ⭐⭐⭐⭐  
**Status log:** [out.md](./out.md)  
**Previous:** [Phase 5](../phase-05-generation-grounding/task.md) · **Next:** [Phase 7](../phase-07-rag-security/task.md)

This is one of the most important phases for you.

Do not build a:

> upload 2 MB PDF → parse everything → embed everything

demo.

Build for:

```text
500 MB PDF
10,000 pages
100,000+ chunks
```

## Learn — Streaming

Do not load the entire file into RAM.

```text
file
 ↓
stream
 ↓
page batches
 ↓
parse
 ↓
chunk
 ↓
queue
```

- [ ] Stream the file
- [ ] Parse in page batches
- [ ] Never hold the full PDF + all chunks in memory

## Learn — Async ingestion

```text
Upload
  ↓
store object
  ↓
create ingestion job
  ↓
queue
  ↓
worker
  ↓
parse
  ↓
chunk
  ↓
embed
  ↓
vector DB
```

The user should not wait for the entire ingestion.

- [ ] Upload returns a job id immediately
- [ ] Object stored (S3 or local S3-compatible)
- [ ] Job status endpoint

## Learn — Queue architecture

You already know Redis/BullMQ. Use it.

```text
API
 │
 ▼
BullMQ
 │
 ├── parser worker
 ├── OCR worker
 ├── chunk worker
 └── embedding worker
```

- [ ] Retries
- [ ] Exponential backoff
- [ ] Idempotency
- [ ] Dead-letter jobs
- [ ] Job status
- [ ] Partial failures
- [ ] Concurrency limits

## Build

- [ ] Streaming parse of a large PDF
- [ ] Async ingestion with job status
- [ ] BullMQ workers split by stage
- [ ] Embedding failure halfway through does not corrupt the job (idempotent resume)
- [ ] Concurrency limits so you cannot melt the embedding API

## Interview questions to be able to answer

- How would you process a 10,000-page PDF without running out of memory?
- What happens if embedding generation fails halfway through ingestion?
- How would you process 1 million chunks?

## Exit criteria

- Upload is async; user is not blocked on full ingest
- Workers, retries, DLQ, idempotency are real, not comments
- [out.md](./out.md) has a writeup of a partial-failure recovery
