// Projects, kept deliberately high level: one line each, no implementation detail.

export type Project = {
  title: string;
  line: string;
  area: string;
  status: 'In progress' | 'Under review' | 'Prototype' | 'Completed';
  year: string;
};

export const ongoing: Project[] = [
  {
    title: 'DOPA: protecting decisions, not activations',
    line: 'Decision-ordered gradient projection for continual LoRA: protect what a model decides, not every internal activation.',
    area: 'Continual learning · LoRA',
    status: 'Under review',
    year: '2026',
  },
  {
    title: 'DOPA for LLM agents',
    line: 'Carrying decision-ordered protection over to agents that keep learning new tasks.',
    area: 'Agentic AI · Continual learning',
    status: 'In progress',
    year: '2026',
  },
  {
    title: 'Is per-task intervention selection worth it?',
    line: 'A pre-specified evaluation and baseline audit of choosing a protection method per task in continual LoRA.',
    area: 'Continual learning · Evaluation',
    status: 'In progress',
    year: '2026',
  },
  {
    title: 'HEAD-LoRA',
    line: 'A LoRA variant that gives adapter capacity only where the model still needs it.',
    area: 'Efficient fine-tuning',
    status: 'In progress',
    year: '2026',
  },
  {
    title: 'Certified release for models optimised against their verifiers',
    line: 'When a language model is trained against its own checker, how do we decide it is safe to release?',
    area: 'Evaluation · AI safety',
    status: 'In progress',
    year: '2026',
  },
  {
    title: 'Hallucination detectors as gates',
    line: 'A position paper: detectors are deployed as release gates, so they should be evaluated as gates.',
    area: 'Trustworthy AI',
    status: 'In progress',
    year: '2026',
  },
  {
    title: 'Representation geometry of transformers and LLMs',
    line: 'How pretrained and fine-tuned models organise classes in feature space; two papers with my supervisors.',
    area: 'Representation learning',
    status: 'In progress',
    year: '2026',
  },
  {
    title: 'Selective question answering over databases',
    line: 'Deciding when an LLM’s answer over a database can be trusted, from agreement across query languages and models.',
    area: 'Agentic AI · Text-to-SQL',
    status: 'Under review',
    year: '2026',
  },
  {
    title: 'Agentic assistant over an 80 GB financial warehouse',
    line: 'Text-to-SQL, retrieval and a knowledge graph over 112 tables and hundreds of millions of rows; it answers only when independent queries agree.',
    area: 'Agentic AI · Text-to-SQL',
    status: 'In progress',
    year: '2026',
  },
  {
    title: 'A national-scale farm accounts dataset',
    line: '25 million curated double-entry transactions from Irish farms, with benchmarks for analytics and machine learning.',
    area: 'Data · Benchmarks',
    status: 'Under review',
    year: '2026',
  },
  {
    title: 'FrontDoor',
    line: 'A multilingual, multi-agent AI front desk for primary care.',
    area: 'Agentic AI · Healthcare',
    status: 'Prototype',
    year: '2026',
  },
  {
    title: 'Machine learning for biopharmaceutical manufacturing',
    line: 'Tracing product carryover and host-cell proteins in multi-product antibody purification from mass-spectrometry data.',
    area: 'Applied ML',
    status: 'In progress',
    year: '2026',
  },
];

export const completed: Project[] = [
  {
    title: 'Danabot conversational AI platform',
    line: 'Banking and healthcare assistants built by the team I led at Part AI Research Center.',
    area: 'LLM products · Team lead',
    status: 'Completed',
    year: '2020 – 2024',
  },
  {
    title: 'Multi-agent medical question answering',
    line: 'A LangGraph multi-agent assistant, 18% better reasoning performance than the system before it.',
    area: 'Agentic AI · Healthcare',
    status: 'Completed',
    year: 'Part AI',
  },
  {
    title: 'Retrieval-augmented banking assistants',
    line: 'Assistants grounded in client documents, on fine-tuned LLMs.',
    area: 'RAG · Banking',
    status: 'Completed',
    year: 'Part AI',
  },
  {
    title: 'Flight-booking dialogue system',
    line: 'Dialogue state tracking with 90% intent accuracy.',
    area: 'Conversational AI',
    status: 'Completed',
    year: 'Part AI',
  },
  {
    title: 'Bilingual English–Persian language services',
    line: 'Paraphrase generation, entity recognition, question answering and sentiment analysis in production.',
    area: 'NLP',
    status: 'Completed',
    year: 'Part AI',
  },
  {
    title: 'University of Limerick assistant',
    line: 'A question-answering assistant over official university content.',
    area: 'RAG · LangGraph',
    status: 'Completed',
    year: '2025',
  },
  {
    title: 'SemEval-2026 systems',
    line: 'Narrative story similarity with multi-view embeddings, and humour generation in three languages and for GIFs with SFT and DPO.',
    area: 'LLMs · Shared tasks',
    status: 'Completed',
    year: '2025 – 2026',
  },
  {
    title: 'BinocularsLLM',
    line: 'Machine-generated text detection; first of 30 teams at PAN 2024.',
    area: 'Trustworthy AI',
    status: 'Completed',
    year: '2024',
  },
  {
    title: 'ToxiCleanse RL',
    line: 'Rewriting toxic text with reinforcement learning while keeping its meaning.',
    area: 'Trustworthy AI · RL',
    status: 'Completed',
    year: '2024',
  },
  {
    title: 'PEFT Unlocked',
    line: 'A Q1 journal review of parameter-efficient fine-tuning and LoRA.',
    area: 'Efficient fine-tuning',
    status: 'Completed',
    year: '2026',
  },
  {
    title: 'BERT-DRE',
    line: 'Sentence matching with BERT and a deep recursive encoder.',
    area: 'NLP',
    status: 'Completed',
    year: '2022',
  },
  {
    title: 'Authorship analysis',
    line: 'Best approach at PAN 2022, and Persian author attribution for my MSc.',
    area: 'NLP · Stylometry',
    status: 'Completed',
    year: '2020 – 2022',
  },
];
