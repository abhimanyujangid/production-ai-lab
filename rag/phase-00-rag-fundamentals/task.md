# Phase 0 — Understand What RAG Actually Is

**Difficulty:** ⭐  
**Status log:** [out.md](./out.md)  
**Next:** [Phase 1 — Embeddings + Vector Search](../phase-01-embeddings-vector-search/task.md)

Before touching libraries, understand the complete flow.

## Flow

```text
                 OFFLINE / INGESTION
                         │
                         ▼
                  Documents / PDFs
                         │
                         ▼
                     Parsing
                         │
                         ▼
                    Cleaning
                         │
                         ▼
                    Chunking
                         │
                         ▼
                    Embeddings
                         │
                         ▼
                  Vector Database
                         │
                         │
                         ▼
                ┌─────────────────┐
User Question → │ Query Processing│
                └────────┬────────┘
                         ▼
                    Retrieval
                         │
                         ▼
                  Reranking
                         │
                         ▼
                    Context
                         │
                         ▼
                       LLM
                         │
                         ▼
                  Grounded Answer
```

## Learn

You should be able to explain each of these in your own words. Write answers in [out.md](./out.md).

- [ ] What is RAG?
- [ ] Why not put the entire PDF into an LLM?
- [ ] What is an embedding?
- [ ] What is a vector?
- [ ] What is semantic search?
- [ ] What is a vector database?
- [ ] What happens during ingestion?
- [ ] What happens during querying?
- [ ] Why does RAG hallucinate?
- [ ] What is retrieval quality vs generation quality?

## Build

Make a **very small TypeScript RAG**. Do not use LangChain. Use the underlying APIs yourself.

```text
TXT files
   ↓
chunk
   ↓
embedding
   ↓
vector DB
   ↓
question
   ↓
retrieve
   ↓
LLM
```

- [ ] Create a TypeScript project (Node.js)
- [ ] Load one or more `.txt` files
- [ ] Chunk the text yourself (simple fixed-size is enough)
- [ ] Call an embedding API directly
- [ ] Store vectors (in-memory array is fine for this phase)
- [ ] Accept a question, embed it, retrieve top-K chunks
- [ ] Send retrieved chunks + question to an LLM API
- [ ] Log every network request (URL, purpose, payload size)

## Goal

You should understand every network request your RAG makes.

## Exit criteria

- You can walk through the diagram above without looking it up
- You can list every HTTP call in your tiny RAG and why it exists
- [out.md](./out.md) has written answers for all 10 explain questions
