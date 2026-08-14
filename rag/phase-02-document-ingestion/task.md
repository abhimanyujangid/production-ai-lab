# Phase 2 — Document Ingestion

**Difficulty:** ⭐⭐½  
**Status log:** [out.md](./out.md)  
**Previous:** [Phase 1](../phase-01-embeddings-vector-search/task.md) · **Next:** [Phase 3](../phase-03-chunking/task.md)

Now move from TXT → real documents.

## Learn — Ingestion pipeline

```text
File
 ↓
File validation
 ↓
Parser
 ↓
Document structure
 ↓
Cleaning
 ↓
Metadata
 ↓
Chunking
 ↓
Embedding
 ↓
Vector DB
```

- [ ] File validation (type, size, mime)
- [ ] Parser vs document structure
- [ ] Cleaning (headers, footers, boilerplate, encoding)
- [ ] Metadata you extract at ingest time vs later

## Build — Format support

Support:

- [ ] TXT
- [ ] Markdown
- [ ] HTML
- [ ] DOCX
- [ ] PDF

Do not lock yourself to one PDF library. Try more than one approach and note tradeoffs in [out.md](./out.md).

## Learn — PDF types (interview-critical)

### Text PDF

```text
PDF
 ↓
PDF parser
 ↓
text
```

### Scanned PDF

```text
PDF
 ↓
render page
 ↓
image
 ↓
OCR
 ↓
text
```

### Mixed PDF

```text
PDF
 ↓
detect text/image
 ↓
text extraction
       OR
OCR
 ↓
normalized document
```

- [ ] Process a text PDF
- [ ] Process a scanned PDF (OCR path)
- [ ] Process a mixed PDF (detect per page, then extract or OCR)
- [ ] Write the distinction in [out.md](./out.md) — this comes up in interviews

## Exit criteria

- Ingestion pipeline handles TXT, Markdown, HTML, DOCX, PDF
- You can explain text vs scanned vs mixed PDFs without notes
- [out.md](./out.md) has parser notes and one example of each PDF type
