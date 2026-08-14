# Phase 0 — Output

**Tasks:** [task.md](./task.md)  
**Connects to:** Phase 0 learn questions + tiny TypeScript RAG build  
**Next fill-in:** [Phase 1 out.md](../phase-01-embeddings-vector-search/out.md)

Fill this file as you complete each item in `task.md`. Do not start Phase 1 until exit criteria are checked.

---

## Progress

- [x] All 10 explain questions answered below
- [x] Tiny TypeScript RAG built (no LangChain)
- [x] Every network request logged and understood

---

## Explain answers

Map 1:1 to the Learn checklist in [task.md](./task.md).

### What is RAG?

Retrieval-Augmented Generation. Instead of asking an LLM to answer from memory, you first **retrieve** relevant pieces of your own documents, then **augment** the prompt with those pieces, then **generate** an answer. The model is a reasoning layer over retrieved evidence, not the source of truth.

### Why not put the entire PDF into an LLM?

Context windows are finite and expensive. A large PDF can exceed the window, drown the question in irrelevant pages, and cost more tokens on every query. Even when it fits, stuffing everything in makes the model worse at finding the one paragraph that matters. Chunking + retrieval is how you pay only for the relevant parts.

### What is an embedding?

A numeric fingerprint of meaning. An embedding model takes text and returns a list of floats so that texts about the same topic land near each other in that space. "vacation policy" and "paid time off" can be close even though the words differ.

### What is a vector?

The actual array of numbers: `[0.02, -0.18, 0.73, ...]`. Dimension count is a property of the embedding model (Gemini `gemini-embedding-001` is 3072 by default). All later "search" is math over these arrays — usually cosine similarity.

### What is semantic search?

Finding text by meaning rather than keyword overlap. You embed the question, compare that vector to stored chunk vectors, and keep the nearest neighbors. "How much PTO do we get?" can match a chunk titled "Vacation" without sharing the word PTO.

### What is a vector database?

Storage plus nearest-neighbor search over embeddings. In production that is pgvector, Pinecone, Qdrant, etc. In this phase it is an in-memory array and a cosine sort. The job is the same: given a query vector, return the closest stored vectors and their original text.

### What happens during ingestion?

Offline path. Documents are parsed, cleaned, split into chunks, each chunk is embedded, and vectors are stored with metadata (source file, chunk id). After this, you can answer questions without re-reading the raw files. In this phase: `.txt` → fixed-size chunk → Gemini embeddings → RAM.

### What happens during querying?

Online path. The user question is embedded with the **same** model used at ingest. That vector is compared to stored chunk vectors. Top-K chunks become context. Context + question go to the LLM, which writes a grounded answer. Optional later steps (not in Phase 0): query rewrite, hybrid search, rerank.

### Why does RAG hallucinate?

Two failure modes. **Retrieval:** the right chunk never made it into the prompt, so the model fills gaps. **Generation:** the right chunk was there, but the model ignored it, mixed chunks, or added facts from training data. RAG reduces hallucinations; it does not delete them. Grounding rules ("answer only from context") and citations make the second case easier to catch.

### What is retrieval quality vs generation quality?

Retrieval quality: did we fetch the right evidence? Measured by whether the gold span is in the top-K. Generation quality: given that evidence, did the model answer faithfully? A wrong answer can be either. If the chunk is missing, fix chunking/search. If the chunk is present and the answer is still wrong, fix the prompt, citations, or model.

---

## Build notes

### Repo / folder

`rag-javascript/phase-00-rag-fundamentals/`

Run:

```bash
cd rag-javascript/phase-00-rag-fundamentals
cp .env.example .env   # set GEMINI_API_KEY from https://aistudio.google.com/apikey
npm install
npm start -- "How many vacation days do Acme employees get?"
```

### Pipeline I implemented

```text
TXT files → chunk → embedding → vector DB → question → retrieve → LLM
```

Notes:

- No LangChain. `fetch` talks to the Gemini API (Google AI Studio) directly.
- Chunking is fixed-size (400 chars, 50 overlap) in `src/chunk.ts`.
- Vector DB is `InMemoryVectorStore` + cosine similarity in `src/store.ts`.
- Every HTTP call is wrapped by `loggedFetch` in `src/http.ts` (URL, purpose, payload bytes, status).
- Sample corpus: `data/acme-handbook.txt` and `data/acme-product.txt`.

### Network requests my RAG makes

| Step | API / destination | Why this call exists | What is sent | What comes back |
| ---- | ----------------- | -------------------- | ------------ | --------------- |
| 1 | `POST .../models/gemini-embedding-001:batchEmbedContents` | Turn each document chunk into a vector so we can search by meaning later | Chunk texts with `taskType: RETRIEVAL_DOCUMENT` | One embedding vector per chunk |
| 2 | `POST .../models/gemini-embedding-001:batchEmbedContents` | Turn the user question into the same vector space as the chunks | Question text with `taskType: RETRIEVAL_QUERY` | One query embedding |
| 3 | `POST .../models/gemini-2.5-flash:generateContent` | Generate an answer using only the retrieved chunks as evidence | System instruction + user context and question | Grounded answer text |

There is no HTTP call for retrieval. Nearest-neighbor search is local cosine over the in-memory array.

### What I refused to hide behind a framework

Chunking, cosine similarity, top-K selection, the embedding HTTP body, and the chat prompt are all written in this folder. Gemini is used as a remote model API, not as a RAG framework.

---

## Exit criteria

- [x] I can walk the ingestion + query diagram without looking it up
- [x] I can list every HTTP call and why it exists
- [x] All explain answers above are filled in my own words

**Ready for Phase 1?** Yes
