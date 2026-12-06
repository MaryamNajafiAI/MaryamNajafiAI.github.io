---
lang: "en"
part: 7
slug: "part-07"
date: "2026-11-21"
chapter: "rag"
series: "From Research to Production"
title: "Conflicting sources in RAG: a system that doubts itself"
summary: "⚖️ Document A says the loan cap is 300 million and document B says 500. How should a RAG system say, bravely and without hallucinating, \"the sources contradict each other\"?"
tags: ["ResearchToProduction", "NLP", "RAG", "Hallucination", "Abstention", "LLMOps"]
---

⚖️ Document A says the loan cap is 300 million and document B says 500. How should a RAG system say, bravely and without hallucinating, "the sources contradict each other"?

**🩸 The real problem**
A typical RAG system works blindly: it always retrieves and always answers. Suppose a new circular has changed the loan cap, but the website FAQ still has the old number. Because the FAQ is shorter and more similar to the user's question, retrieval ranks it higher, and without a source-priority policy, the old FAQ always wins. When sufficient documents can't be found, things get even worse: Google's Sufficient Context study (ICLR 2025) showed that in this situation models hallucinate more often than they abstain.

**🔧 From paper to production**
1️⃣ First, figure out what kind of conflict you're dealing with: Google's CONFLICTS benchmark (2025) distinguishes four types of conflict: complementary information, outdated information, conflicting opinions and misinformation. The hardest was "conflicting opinions": with a standard prompt, Gemini 2.5 Flash presented both viewpoints fairly in only 36.2% of cases. When the models were given the correct conflict type, correct behavior improved by 24 points on average, so the main bottleneck is identifying the type of conflict. Before answering, detect the conflict type with a lightweight call, and if it can't be resolved, show both answers with citations and say explicitly: "The sources disagree".
2️⃣ Then teach your RAG to doubt itself: Self-RAG (ICLR 2024) teaches the model to produce reflection tokens while generating and to ask itself: Is retrieval needed at all? Is this document relevant to the question (ISREL)? Is the claim I wrote actually supported by the document (ISSUP)? Then, among several possible continuations, it picks the one with the strongest supporting document. If you don't want to retrain the main model, CRAG does the same thing with a lightweight external evaluator: it labels documents as Correct, Incorrect or Ambiguous, runs a fallback for irrelevant documents, and passes only the useful sentences from relevant documents to the model.
3️⃣ Write the conflict-resolution policy in code, not in the prompt: the official circular has first priority, then the FAQ, then email; across versions, the newest valid version wins; and the effective date is checked separately from the publication date. Convert Persian calendar dates to a standard format in the metadata at ingestion (Part 4).
4️⃣ Make sentence-level citation mandatory; any claim that isn't tied to a specific chunk is a red flag and a structural error.
5️⃣ Before generating, assess whether the context is sufficient with a separate judge; by combining this signal with the model's own confidence, Google raised the share of correct answers among the answers given by 2 to 10%. If it isn't sufficient, retrieve at most one more time and then abstain (comment 1).
6️⃣ Change your eval scoring: a correct answer gets +1, "I don't know" gets zero, and a wrong answer gets a negative score. OpenAI has proposed that with a 90% confidence threshold, each wrong answer should be penalized 9 points.

**🎯 Summary**
The difference between demo RAG and enterprise RAG is the ability to say two sentences: "I don't know" and "The sources disagree". A system that never says them is hallucinating.

💬 What exactly does your system do when it finds two contradictory documents?

⏭ Part 8: The system answers correctly today; how do we know it will still do so next month? In the next part, we cover monitoring RAG in production.

## 💬 Details and examples

Reasoning models won't automatically save you either: in Meta's AbstentionBench (20 models, 20 datasets), reasoning training reduced abstention ability by 24% on average, and making the model bigger didn't help.
OpenAI's paper Why Language Models Hallucinate (September 2025) showed that most benchmarks count only accuracy, and under that scoring, guessing always beats "I don't know". More retrieval doesn't necessarily help either. The DeclineCraft preprint (October 2026), covering 27 models, showed that single-step RAG raises correct abstention almost everywhere, but when the model could retrieve for up to two more rounds on its own, the correct-abstention rate dropped in 30 of 40 configurations (by 10 points on average), while accuracy only went from 68.5 to 69.3 percent. Adding query rewriting and reranking also reduced abstention in all 12 models tested. So measure every retrieval improvement with an abstention eval as well: alongside your golden set, you need a set of unanswerable questions.

An example: suppose today is 20 Aban and we have three documents. The FAQ says the cap is 300 million, the circular from Mehr says 500 million from 1 Azar, and an email from one branch says 400. The correct answer is: "The current cap is 300 million toman, and according to circular [citation] it will rise to 500 million from 1 Azar". The branch email is set aside because its source ranks lower, and if the circular had no effective date, the system should state exactly that ambiguity.

## 📎 Sources

Joren et al., Sufficient Context: A New Lens on RAG Systems (ICLR 2025) | Cattan et al., DRAGged into Conflicts (CONFLICTS, arXiv 2506.08500) | Kirichenko et al., AbstentionBench (arXiv 2506.09038) | Kalai et al., Why Language Models Hallucinate (arXiv 2509.04664) | Thakur et al., DeclineCraft (arXiv 2610.28340) | Wallat et al., Correctness is not Faithfulness in RAG Attributions (ICTIR 2025) | Asai et al., Self-RAG (ICLR 2024) | Yan et al., Corrective Retrieval Augmented Generation (arXiv 2401.15884)
