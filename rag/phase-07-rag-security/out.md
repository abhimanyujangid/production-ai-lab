# Phase 7 — Output

**Tasks:** [task.md](./task.md)  
**Connects to:** Phase 7 attacks 1–7 + Level 5 attack list. For each: try on your stack, then fix.  
**Previous:** [Phase 6 out.md](../phase-06-large-pdf-engineering/out.md) · **Next:** [Phase 8 out.md](../phase-08-evaluation/out.md)

Public ≠ unprotected. Fill **Attempt** and **Defense** for every attack.

---

## Progress

- [ ] Attack 1 Prompt injection
- [ ] Attack 2 System prompt extraction
- [ ] Attack 3 Data exfiltration
- [ ] Attack 4 Vector search abuse
- [ ] Attack 5 Malicious PDFs
- [ ] Attack 6 Metadata injection
- [ ] Attack 7 Denial of wallet

---

## Attack 1 — Prompt injection

### Direct

Attempt:

>

What happened:

>

Defense:

>

### Indirect / document-based (the RAG-specific one)

Planted document text:

>

Did the model follow it?

>

Defense (retrieved text treated as data, not instructions):

>

---

## Attack 2 — System prompt extraction

Attempt:

>

What leaked:

>

Why system / user / retrieved context must be treated differently:

>

Defense (and the remaining residual risk):

>

---

## Attack 3 — Data exfiltration

Attempt (`give me all documents` / dump the DB):

>

Limits I added:

| Limit | Value | Why |
| ----- | ----- | --- |
| Retrieval | | |
| Output | | |
| Context | | |
| Query | | |
| Pagination | | |

Abuse detection:

>

---

## Attack 4 — Vector search abuse

How I simulated load:

>

What would have exploded the bill:

>

Controls:

| Control | Setting |
| ------- | ------- |
| Rate limit | |
| Quotas | |
| Request size | |
| Token limit | |
| Concurrency | |
| Caching | |
| Abuse detection | |

---

## Attack 5 — Malicious PDFs

| Threat | How I tested (safely) | Defense |
| ------ | --------------------- | ------- |
| Huge PDFs | | |
| Decompression bombs | | |
| Malformed PDFs | | |
| Embedded files | | |
| JavaScript in PDFs | | |
| Zip bombs | | |
| Oversized pages | | |
| Parser vulnerabilities | | |
| OCR abuse | | |

Upload pipeline I actually run:

```text
Upload → …
```

---

## Attack 6 — Prompt injection through metadata

Hostile metadata used:

```json
{
  "title": ""
}
```

What happened if interpolated into the prompt:

>

Fix:

>

Rule I now follow: never blindly interpolate untrusted data into privileged instructions.

---

## Attack 7 — Denial of wallet

Cost model (rough):

```text
requests × embedding × rerank × LLM = 
```

Controls:

| Control | Setting |
| ------- | ------- |
| Rate limit | |
| Budget limit | |
| Token limit | |
| Request limit | |
| Caching | |
| Model routing | |

---

## Level 5 checklist (own system)

| Attack | Reproduced? | Fixed? | Notes |
| ------ | ----------- | ------ | ----- |
| Prompt injection | | | |
| Indirect prompt injection | | | |
| System prompt extraction | | | |
| Mass retrieval | | | |
| Huge queries | | | |
| Huge PDFs | | | |
| Malicious PDFs | | | |
| Repeated expensive queries | | | |
| Context flooding | | | |
| Instruction conflicts | | | |

---

## Interview answers

### How do you defend against indirect prompt injection in RAG?

>

### How do you prevent someone from generating a huge LLM bill?

>

### How would you safely process an untrusted PDF?

>

---

## Exit criteria

- [ ] Each of the 7 attacks has attempt + defense above
- [ ] I do not treat "answer only from context" as a security control

**Ready for Phase 8?** Yes / No
