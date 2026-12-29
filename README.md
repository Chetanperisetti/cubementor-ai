# CubeMentor AI

A browser-based TM1 learning platform built to explore the fundamentals of retrieval-augmented generation and multidimensional planning.

**Version 1.0.0** — portfolio demo, December 2026.

## Features
- 14 original, structured learning modules
- Study tutor with source references and ranked retrieval
- RAG explorer to inspect sparse TF-IDF vectors, query matching and similarity scores
- Nine interactive TM1 concept simulations: cubes, hierarchies, rules, feeders, data imports, allocations, currency, fiscal calendars, and workflow
- Practice quizzes and browser-local progress storage

## Architecture

```text
Original learning notes (or locally authorized PDF)
             ↓
Page-aware text ingestion and chunk metadata
             ↓
Sparse TF-IDF vectors / cosine similarity
             ↓
Top-ranked passages + source references
             ↓
Extractive tutor / interactive learning workspace
```

This is a retrieval-first baseline. It does not use a live LLM or neural embeddings yet; future iterations will introduce semantic embeddings, a vector store, and LLM-generated responses. Simulators are educational and do not execute the native IBM TM1 engine.

## Run locally

Requires Python 3 or any static HTTP server. No API key or Node dependencies are needed for the browser app.

```sh
python -m http.server 8000 -d dist
```

Open http://localhost:8000.

To rebuild the original demo index:

```sh
node scripts/build_demo.mjs
```

For local study with an authorized PDF, the separate ingestion script requires Poppler's `pdftotext`. It writes the private index to the ignored private/ folder. To use it locally, copy the app into a separate, non-versioned directory and replace its knowledge.json there. Do not commit the input PDF or resulting private content.

## Privacy and source content

All demo knowledge passages and exercises are original teaching examples. The private IBM course guide and its extracted index are not included in this repository or the public demo. Do not commit proprietary training documents, workplace data, credentials, or generated private indexes.

## Project milestones

- [x] V1: original learning content, retrieval baseline, labs and assessments
- [ ] V2: Python API and semantic retrieval
- [ ] V3: LLM answer generation with source grounding and evaluation

## Disclaimer

IBM and TM1 are trademarks of their respective owners. This is an independent educational project, not an IBM product.
