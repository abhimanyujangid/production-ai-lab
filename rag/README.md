# Production RAG Roadmap

Learn RAG by building it yourself in TypeScript — no LangChain until you can reproduce the important pieces without it.

```text
RAG fundamentals → ingestion → retrieval → generation → evaluation
→ large PDFs → security → production architecture → scaling → advanced RAG
→ attack/defense → interview mastery
```

## Where you are

You already have a working RAG pipeline (FastAPI, Pinecone, OpenAI embeddings, sliding-window chunking). Do not spend weeks on basic LangChain syntax.

```text
                    YOU ARE HERE
                         ↓
        ┌─────────────────────────────┐
        │ Working RAG implementation  │
        └──────────────┬──────────────┘
                       ↓
                 Deep retrieval
                       ↓
               Large PDF systems
                       ↓
               Evaluation systems
                       ↓
                Security / attacks
                       ↓
             Production architecture
                       ↓
                 Scale / cost
                       ↓
               Advanced RAG
```

**Rule:** for the first several phases, build the core pipeline in TypeScript yourself. Introduce frameworks only after you can reproduce the important pieces without them.

## Phases

| Phase | Folder | Topic | Difficulty |
| ----- | ------ | ----- | ---------: |
| 0 | [phase-00-rag-fundamentals](./phase-00-rag-fundamentals/) | RAG fundamentals | ⭐ |
| 1 | [phase-01-embeddings-vector-search](./phase-01-embeddings-vector-search/) | Embeddings + vectors | ⭐⭐ |
| 2 | [phase-02-document-ingestion](./phase-02-document-ingestion/) | Document ingestion | ⭐⭐½ |
| 3 | [phase-03-chunking](./phase-03-chunking/) | Chunking | ⭐⭐⭐ |
| 4 | [phase-04-retrieval-engineering](./phase-04-retrieval-engineering/) | Retrieval engineering | ⭐⭐⭐½ |
| 5 | [phase-05-generation-grounding](./phase-05-generation-grounding/) | Generation + grounding | ⭐⭐⭐½ |
| 6 | [phase-06-large-pdf-engineering](./phase-06-large-pdf-engineering/) | Large PDF processing | ⭐⭐⭐⭐ |
| 7 | [phase-07-rag-security](./phase-07-rag-security/) | RAG security | ⭐⭐⭐⭐½ |
| 8 | [phase-08-evaluation](./phase-08-evaluation/) | Evaluation | ⭐⭐⭐⭐½ |
| 9 | [phase-09-production-architecture](./phase-09-production-architecture/) | Production architecture | ⭐⭐⭐⭐⭐ |
| 10 | [phase-10-advanced-rag](./phase-10-advanced-rag/) | Advanced RAG | ⭐⭐⭐⭐⭐ |
| Capstone | [capstone-public-production-rag](./capstone-public-production-rag/) | Public production RAG | ⭐⭐⭐⭐⭐ |

Each phase folder has:

- **`task.md`** — what to learn, what to build, experiments, interview questions
- **`out.md`** — your working log. Fill it in as you complete each task. It maps 1:1 to that phase's `task.md`

## How to use each phase

1. Open `task.md` and work the checklist in order.
2. Record answers, code notes, experiment results, and interview answers in `out.md`.
3. Do not start the next phase until the **Exit criteria** in `out.md` are checked.

## Learning levels (how to build, not just what)

| Level | Add |
| ----- | --- |
| 1 | TypeScript → embedding API → pgvector → LLM. No LangChain. |
| 2 | PDF → parser → chunker → embedding |
| 3 | Hybrid search, reranking, citations, evaluation |
| 4 | Large PDFs, queues, workers, OCR, S3, retries, idempotency |
| 5 | Attack your own system, then fix every attack |

## Stack

| Area | Choice |
| ---- | ------ |
| Core | TypeScript, Node.js |
| API | Fastify (or NestJS if you want enterprise architecture) |
| PDF | Learn several parsers, do not lock to one library |
| OCR | Tesseract, cloud OCR, vision models |
| Database | PostgreSQL + pgvector |
| Search | PostgreSQL full-text / BM25-style + pgvector |
| Queue | Redis + BullMQ |
| Storage | S3 |
| LLM | LLM API. Do not train models. |
| Observability | OpenTelemetry, structured logging, metrics, tracing |

## Interview bar (end of roadmap)

You should answer these from understanding, not memorization:

- Explain the complete lifecycle of a PDF in a RAG system.
- How do you decide chunk size and overlap?
- Why can semantic search fail?
- When would BM25 outperform vector search?
- Why retrieve 50 and rerank to 5?
- How would you process a 10,000-page PDF without running out of memory?
- What happens if embedding generation fails halfway through ingestion?
- How would you process 1 million chunks?
- How do you defend against indirect prompt injection in RAG?
- How do you prevent someone from generating a huge LLM bill?
- How would you safely process an untrusted PDF?
- How do you know your RAG system is actually improving?
- The LLM gives a wrong answer. How do you determine whether the problem is retrieval or generation?
- When would you use hybrid search, reranking, query rewriting, Graph RAG, or agentic RAG?
