# Phase 2 — Output

**Tasks:** [task.md](./task.md)  
**Connects to:** Phase 2 ingestion pipeline, format parsers, text vs scanned vs mixed PDFs  
**Previous:** [Phase 1 out.md](../phase-01-embeddings-vector-search/out.md) · **Next:** [Phase 3 out.md](../phase-03-chunking/out.md)

---

## Progress

- [ ] Pipeline stages understood and implemented
- [ ] TXT, Markdown, HTML, DOCX, PDF supported
- [ ] Text / scanned / mixed PDF distinction written

---

## Pipeline notes

Map 1:1 to the pipeline in [task.md](./task.md).

| Stage | What I do | Failure modes |
| ----- | --------- | ------------- |
| File | | |
| File validation | | |
| Parser | | |
| Document structure | | |
| Cleaning | | |
| Metadata | | |
| Chunking | | |
| Embedding | | |
| Vector DB | | |

---

## Format support

| Format | Library / approach | What works | What breaks |
| ------ | ------------------ | ---------- | ----------- |
| TXT | | | |
| Markdown | | | |
| HTML | | | |
| DOCX | | | |
| PDF | | | |

PDF library comparison (do not lock to one):

>

---

## PDF types

### Text PDF

Example file:

>

What happened:

>

### Scanned PDF

Example file:

>

OCR path notes:

>

### Mixed PDF

Example file:

>

How I detect text vs image per page:

>

### Interview answer — why this distinction matters

>

---

## Exit criteria

- [ ] Ingestion handles TXT, Markdown, HTML, DOCX, PDF
- [ ] I can explain text vs scanned vs mixed PDFs without notes
- [ ] Parser notes and one example of each PDF type are filled in

**Ready for Phase 3?** Yes / No
