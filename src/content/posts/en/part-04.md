---
lang: "en"
part: 4
slug: "part-04"
date: "2026-11-14"
chapter: "rag"
series: "From Research to Production"
title: "Enterprise RAG: seven steps from parsing to access control"
summary: "📚 On 50 PDFs, the RAG demo was excellent. On the organization's 100,000 real documents, recall collapsed, and the culprit was not the language model; it was data that had been broken before it reached the model."
tags: ["ResearchToProduction", "NLP", "RAG", "PersianNLP", "DocumentAI", "EnterpriseAI", "HybridSearch", "Reranking", "InformationRetrieval"]
---

📚 On 50 PDFs, the RAG demo was excellent. On the organization's 100,000 real documents, recall collapsed, and the culprit was not the language model; it was data that had been broken before it reached the model.

**🩸 The real problem**
At scale, the RAG problem is no longer an LLM problem; it is a data engineering and information retrieval problem. When the document volume grows from a few test files to tens of thousands of regulations, contracts, financial reports and circulars, three errors almost always show up. The first is repeated headers and footers: the phrase "Confidential, page 3 of 40" gets into every chunk and makes the page vectors look alike. The second is a table broken up row by row, which separates the figure "500 million toman" from its column header, "Microloan cap". And the third, the most dangerous of all, is version conflict: two versions of the same circular sit side by side in the index with no version label, and yesterday's obsolete document becomes today's wrong answer to a customer. With Persian documents, this challenge starts even earlier, at the very first line of text extraction, where some official PDFs scramble the order of the letters or, for example, output "کالای" as "کاالی", and mismatches in "ي/ی" and "ك/ک" between the index and the query keep the right document from being found.

**🔬 A production-grade pipeline**
We need a seven-stage chain; the first three stages build data quality:

**1️⃣ Step one: Layout-aware Parsing**
Instead of simple PDF loaders, test Docling or VLM-based parsers such as PaddleOCR-VL (which officially supports Persian) on your organization's hardest PDFs. Check the output by searching for a few keywords; if the half-spaces (ZWNJ) do not come out right, the rest of the pipeline is meaningless. For scans, ColPali (English-centric) is also an option: instead of OCR, it embeds the page image itself.

**2️⃣ Step two: Structure-aware Chunking**
Chunk boundaries should be headings and paragraphs, not equal-sized pieces. Convert tables to Markdown and repeat the column headers in every chunk. Remove headers and footers at this stage, and give each chunk its source, date, version and access level as metadata. For size, 256 to 512 tokens with a small overlap is a reasonable starting point, but find the final number on your own golden set (Part 3); for analytical questions, larger chunks usually work better.

**3️⃣ Step three: Contextual Retrieval**
Before embedding, use a lightweight model to prepend to each chunk a 50- to 100-token description of its place in the whole document; for example, "This clause is from the 1404 lending facilities regulations, housing loan chapter". Anthropic reports that, combined with BM25, this reduces the retrieval failure rate by 49%, and with a reranker by up to 67%. A cheaper alternative is late chunking: the whole document is embedded in one pass, and then the vector for each chunk is separated out.

**🎯 Summary of section 1**
Most of the RAG budget goes into choosing the model, while most failures happen in this data layer. Garbage in, garbage out is still the first rule: text that was extracted badly or chunked poorly cannot be fixed by any model.

---

🔎 The data is clean, but RAG still can't find the right document? Now the problem is in retrieval itself and in maintaining the index; that is what the remaining four steps of the pipeline are for.

**4️⃣ Step four: Hybrid Search + RRF**
Vector search is excellent at capturing meaning, but it is poor at finding a circular number, an error code or a national ID number, and that is exactly what BM25 is good at. Run both in parallel and merge the results with Reciprocal Rank Fusion; the k=60 from the original paper is usually enough. Just make sure BM25 also sees the same Persian normalization of the query (Part 2).

**5️⃣ Step five: Two-stage Retrieval with a Reranker**
In the first stage, hybrid search pulls out about 50 to 100 candidates; in the second stage, a reranker scores them precisely and only the top 5 reach the LLM. Among open models, Qwen3-Reranker and bge-reranker-v2-m3 are good options. Databricks reports that adding a reranker raised Recall@10 from 74% to 89%, with a minimum latency of 1.5 seconds for 50 results.

**6️⃣ Step six: Change Data Capture and Freshness SLA**
Track changes with CDC for databases, webhooks for services and content hashes for files, so that only the chunks that changed are re-embedded. Tombstone deletions and write a freshness SLA, for example "every new circular must be visible in search no later than 15 minutes after publication", and monitor this number the way you monitor uptime.

**7️⃣ Step seven: Access Control inside retrieval**
Each user should only get answers built from the documents they are authorized to see. So apply the access level as a metadata filter at search time, so that confidential documents never make it into the results at all. If you search first and try to remove unauthorized content after the answer is generated, it is too late: the model has already read that document, and part of it, such as executive salaries or the terms of a contract, may end up in an ordinary employee's answer.

**🏭 Infrastructure**
For 100,000 documents, which usually means a few hundred thousand to a few million chunks, Qdrant, Milvus and pgvector are all sufficient. The one trap is in pgvector: it first finds the nearest vectors and then applies the access filter to them. If a user has access to only 10% of the documents, the default settings return only 4 results on average. The iterative\_scan option (since version 0.8) keeps searching until enough results are found; turn it on. Also record the versions of the pipeline and the embedding model, because changing either one means rebuilding the entire index.

**📏 Continuous evaluation**
Measure retrieval quality separately, with Recall@10 and MRR on the golden set. Every week, also read 20 failed questions by hand and label the root cause of each error: parsing, chunking, retrieval or generation. Believe me, no dashboard can replace this analysis.

**🎯 Summary**
An enterprise RAG system is not the product of connecting an LLM to a vector DB; it is an engineering chain that starts with correct text extraction and leads to precise retrieval and an always-fresh index, and its quality is set by the weakest link in that chain.

⏭ Part 5: When RAG answers are weak, the first advice is usually "increase Top-K". In the next part, we show why more context often lowers accuracy, and how to give the model less, but more precise, context.

## 📎 Sources

Docling | PaddleOCR-VL (arXiv 2510.14528) | Faysse et al., ColPali (2024) | NVIDIA, Finding the Best Chunking Strategy (2025) | Anthropic, Introducing Contextual Retrieval (2024) | Günther et al., Late Chunking (Jina AI, 2024) | Cormack et al., Reciprocal Rank Fusion (SIGIR 2009) | Qwen3-Reranker (2025) | BAAI bge-reranker-v2-m3 | FaMTEB (EMNLP 2025 Findings) | Databricks, Reranking in Mosaic AI Vector Search (2025) | pgvector README (iterative index scans)
