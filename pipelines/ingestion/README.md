# pipelines/ingestion

Deterministic and idempotent extraction, normalization, chunking, and vector embedding pipeline.

## Flow
1. Extract content from Sanity CMS via GROQ API.
2. Normalize Portable Text and validate Unicode/Urdu.
3. Heading-aware chunking (350-500 tokens).
4. Embed with `intfloat/multilingual-e5-small`.
5. Store canonical chunks in PostgreSQL and vector points in Qdrant.

### Published Medium case studies

The Work pages and the RAG index share the Medium article snapshot in
`apps/web/content/medium-case-studies.json`. It includes the original article
text, headings, captions, artwork URLs, and Medium source links. The ingestion
pipeline indexes the text and captions with their heading context and links
citations to the corresponding portfolio page. The native SMVBasen article is
loaded from `apps/web/content/smvbasen-article.json` by both the site and the
same incremental ingestion path.

Run the **Refresh External RAG Sources** GitHub workflow with
`case_studies_only` enabled to publish just these documents to the existing
Neon/Qdrant index. The same incremental path runs during the scheduled refresh.
For local verification without hosted credentials, use
`python -m pipelines.rebuild_index --case-studies-only --mock`.
