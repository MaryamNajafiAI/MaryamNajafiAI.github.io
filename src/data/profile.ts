// Everything about the site owner that appears on more than one page.
// Edit here, and every page updates.

export const profile = {
  name: 'Maryam Najafi',
  nameFa: 'مریم نجفی',
  role: 'Senior Agentic AI Researcher & Technical Lead',
  headline: 'Senior Agentic AI Researcher · Technical Lead · AI Consultant',
  focus: ['agentic and multi-agent AI systems', 'enterprise RAG', 'continual learning for LLMs'],
  location: 'Limerick, Ireland',
  affiliation: 'University of Limerick',
  // Leave empty to hide the email button everywhere. The contact form also sends here.
  email: 'najafi.maryam@ul.ie',
  links: {
    scholar: 'https://scholar.google.com/citations?user=puRlOcwAAAAJ&hl=en',
    linkedin: 'https://www.linkedin.com/in/maryaminj',
    github: 'https://github.com/MaryamNajafiAI',
    orcid: 'https://orcid.org/0000-0001-5025-2044',
    acl: 'https://aclanthology.org/people/maryam-najafi/',
  },
  // Short description for search engines and link previews (keep under 160 characters).
  seo: 'Maryam Najafi: senior agentic AI researcher, technical lead and AI consultant. LLM agents, enterprise RAG and continual learning for LLMs.',
  tagline:
    'I design agentic AI systems that hold up in production, advise organisations on building them, and research how language models and agents can keep learning without forgetting.',
  intro: [
    'I am a senior agentic AI researcher, technical lead and AI consultant with more than eight years in NLP and language models.',
    'At Part AI Research Center I led the technical team behind Danabot, a conversational AI platform for banking and healthcare clients, for two and a half years: I turned client needs into scoped LLM programmes, set the research and engineering plan, and mentored the engineers who delivered multi-agent assistants, retrieval-augmented chatbots and bilingual language services.',
    'Today I combine doctoral research at the University of Limerick, on how LLMs and agents keep learning without forgetting, with leading an agentic text-to-SQL assistant over an 80 GB financial data warehouse for Ifac, and I teach machine learning and database systems at UL.',
  ],
  principle:
    'I care about fair evaluation: equal budgets, tuned baselines and clear metrics. In my own experiments, several published methods did not beat a well-tuned baseline, and that shapes how I design, review and report every study.',
  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Persian', level: 'Native' },
    { name: 'Turkish', level: 'Fluent' },
  ],
};

export const researchThemes = [
  {
    key: 'agents',
    title: 'Agentic AI & enterprise retrieval',
    text: 'Agents that plan, call tools and verify their answers; multi-agent workflows in LangGraph; retrieval grounded in an organisation’s own documents, databases and knowledge graphs.',
    tags: ['LLM agents', 'Multi-agent', 'RAG', 'GraphRAG'],
  },
  {
    key: 'continual',
    title: 'Continual learning for LLMs and agents',
    text: 'When does a new task interfere with what a model already knows, and how do we protect its decisions while it keeps learning?',
    tags: ['LoRA', 'Forgetting', 'Gradient projection'],
  },
  {
    key: 'peft',
    title: 'Efficient adaptation of LLMs',
    text: 'The mathematics behind LoRA and its variants, and when each one is worth its cost.',
    tags: ['PEFT', 'LoRA variants'],
  },
  {
    key: 'trust',
    title: 'Trustworthy language AI',
    text: 'Machine-generated text detection, detoxification with reinforcement learning, hallucination detection and certified release.',
    tags: ['Evaluation', 'Safety', 'RL'],
  },
];

// Areas of expertise, agentic work and consulting first.
export const expertise = [
  {
    title: 'Agentic AI & multi-agent systems',
    text: 'Designing agents that plan, call tools and check their own answers: multi-agent orchestration in LangGraph, structured outputs, guardrails and human hand-off.',
  },
  {
    title: 'AI consulting & strategy',
    text: 'Advising organisations on where agents and LLMs pay off: build-or-adapt decisions, model and vendor choice, cost and latency trade-offs, and release criteria.',
  },
  {
    title: 'Enterprise RAG & text-to-SQL',
    text: 'Agents that query an organisation’s databases, documents and knowledge graphs: text-to-SQL at warehouse scale, hybrid search, re-ranking and answers that cite their sources.',
  },
  {
    title: 'Technical leadership',
    text: 'Leading research and engineering teams, turning client and product needs into scoped AI programmes, code review, planning and mentoring.',
  },
  {
    title: 'Agentic AI research',
    text: 'Continual learning for LLMs and agents, parameter-efficient fine-tuning, evaluation of agents and hallucination detectors, peer-reviewed publication.',
  },
  {
    title: 'Responsible & regulated data',
    text: 'Confidential banking, healthcare and finance data under GDPR, FAIR documentation, privacy-aware pipelines.',
  },
];

// Technical toolkit, grouped. Shown near the top of the CV.
export const toolkit = [
  { group: 'Agentic & LLM', items: 'LangGraph, LangChain, multi-agent orchestration, tool calling, structured outputs, guardrails' },
  { group: 'Retrieval & data', items: 'Text-to-SQL, RAG, GraphRAG, knowledge graphs, hybrid search (BM25 + dense), re-rankers, vector databases' },
  { group: 'Models & training', items: 'PyTorch, Hugging Face, PEFT / LoRA, SFT, DPO, RLHF, vLLM' },
  { group: 'Engineering', items: 'Python, SQL Server and MySQL, FastAPI, Docker, MLflow, Git' },
];
