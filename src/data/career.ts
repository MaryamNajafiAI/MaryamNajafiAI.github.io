// Experience, education, teaching, awards and news.

export type Role = {
  title: string;
  period: string;
};

export type Job = {
  org: string;
  orgNote?: string;
  place: string;
  period: string;
  kind: 'industry' | 'academia';
  roles: Role[];
  summary: string;
  points: string[];
};

export const experience: Job[] = [
  {
    org: 'Ifac',
    orgNote: 'Irish accountancy and advisory firm for farming and agribusiness',
    place: 'Limerick, Ireland · Hybrid',
    period: 'Aug 2026 – Present',
    kind: 'industry',
    roles: [{ title: 'Agentic AI Consultant (contract)', period: 'Aug 2026 – Present' }],
    summary: 'Leading an agentic AI assistant that answers business questions directly from the firm’s financial data warehouse.',
    points: [
      'Leading the design and build of an agentic text-to-SQL assistant over a SQL Server warehouse of 112 tables, more than 80 GB and hundreds of millions of rows of financial records.',
      'The agent plans its queries, writes and checks its own SQL, and reports a figure only when two independent query paths agree; otherwise it declines.',
      'Combines text-to-SQL with retrieval over the firm’s documents and a knowledge graph built from the data’s relationships.',
      'Runs on self-hosted open-weight models, so confidential client records are never sent to external AI services; every release passes accuracy and grounding tests first.',
    ],
  },
  {
    org: 'University of Limerick',
    orgNote: 'Research Ireland Centre for Research Training in AI',
    place: 'Limerick, Ireland',
    period: 'Jan 2024 – Present',
    kind: 'academia',
    roles: [
      { title: 'Doctoral Researcher, Artificial Intelligence', period: 'Jan 2024 – Present' },
      { title: 'Teaching, Machine Learning & Database Systems', period: 'Sep 2024 – Present' },
    ],
    summary: 'Doctoral research on how large language models keep learning without forgetting, alongside university teaching.',
    points: [
      'Research on continual learning for LLMs: predicting when a new task will interfere with existing knowledge and choosing the right protection for each task, benchmarked against well-tuned LoRA baselines under equal budgets.',
      'Lead author of PEFT Unlocked, a review of parameter-efficient fine-tuning in Artificial Intelligence Review (Springer, Q1).',
      'Co-developed BinocularsLLM, first of 30 teams at PAN 2024, and led ToxiCleanse RL, a PPO-based detoxification method.',
      'Teach in Dr. Nikola S. Nikolov’s undergraduate and postgraduate modules on machine learning and database systems.',
    ],
  },
  {
    org: 'Part AI Research Center',
    orgNote: 'AI research and product company',
    place: 'Tehran, Iran',
    period: 'Apr 2020 – Oct 2024',
    kind: 'industry',
    roles: [
      { title: 'Technical Team Lead, Danabot', period: 'Apr 2022 – Oct 2024' },
      { title: 'NLP Researcher / Engineer', period: 'Apr 2020 – Oct 2024' },
    ],
    summary: 'Four and a half years building LLM and NLP products for banking and healthcare clients, two and a half of them leading the team.',
    points: [
      'Led the technical team behind Danabot, a conversational AI platform for banking and healthcare clients: turned client and product requirements into research and engineering plans, and ran planning, code review and retrospectives.',
      'Mentored junior and senior engineers, and raised delivery risks early with business stakeholders.',
      'Designed a multi-agent medical question-answering assistant in LangGraph that improved reasoning performance by 18% over the previous system.',
      'Delivered retrieval-augmented assistants for banking clients on fine-tuned LLMs, grounded in client documents through retrieval and re-ranking.',
      'Led research on dialogue state tracking for a flight-booking assistant that reached 90% intent accuracy, and shipped bilingual English–Persian language services to production.',
      'Ran GDPR-compliant preparation and FAIR documentation of confidential healthcare and banking data.',
    ],
  },
];

export const education = [
  {
    degree: 'PhD in Computer Science (Artificial Intelligence)',
    school: 'University of Limerick, Ireland',
    period: '2024 – 2027 (expected)',
    points: [
      'Thesis: Weight optimisation during training of NLP applications.',
      'Research Ireland scholarship, Centre for Research Training in Artificial Intelligence (Grant 18/CRT/6223).',
      'Supervisors: Simon Colreavy-Donnelly and Salaheddin Alakkari.',
    ],
  },
  {
    degree: 'MSc in Computer Engineering (Artificial Intelligence)',
    school: 'Malek Ashtar University of Technology, Iran',
    period: '2018 – 2020',
    points: ['Graduated top of class, GPA 19.3 / 20.', 'Thesis: Authorship identification using AI-based stylometry.'],
  },
  {
    degree: 'BSc in Computer Engineering',
    school: 'Buein Zahra Technical University, Iran',
    period: '2013 – 2018',
    points: ['Top 10% of class, GPA 16.41 / 20.'],
  },
];

export type Course = {
  code: string;
  title: string;
  area: 'Machine learning' | 'Databases & SQL';
  level: string;
  term: string;
  topics: string[];
};

export const teachingIntro = {
  lead: 'Dr. Nikola S. Nikolov',
  dept: 'Department of Computer Science and Information Systems, University of Limerick',
  since: 'September 2024',
};

export const teaching: Course[] = [
  {
    code: 'CS4168',
    title: 'Machine Learning (Data Mining)',
    area: 'Machine learning',
    level: 'Undergraduate',
    term: '2025/26 · Semester 2',
    topics: ['Supervised and unsupervised learning', 'Classification (ID3, k-NN and beyond)', 'Group machine-learning projects and their assessment'],
  },
  {
    code: 'CS6401',
    title: 'Database Systems in Practice',
    area: 'Databases & SQL',
    level: 'Postgraduate',
    term: '2026/27 · Semester 1',
    topics: ['SQL querying and aggregation', 'Functional dependencies and keys', 'SQL injection and secure queries', 'Query tuning with indexes', 'Transaction management', 'NoSQL and distributed data'],
  },
  {
    code: 'CS4416',
    title: 'Database Systems',
    area: 'Databases & SQL',
    level: 'Undergraduate',
    term: '2026/27 · Semester 1',
    topics: ['Joins, subqueries and set operators', 'Views, foreign keys and triggers', 'Normal forms and 3NF synthesis', 'Exam preparation'],
  },
];

export const mentoring = [
  {
    title: 'Technical Team Lead, Part AI Research Center',
    period: '2022 – 2024',
    text: 'Mentored junior and senior engineers through code review, planning and one-to-one support while leading the Danabot team.',
  },
  {
    title: 'From Research to Production · از ریسرچ تا پروداکشن',
    period: '2026 – Present',
    text: 'A free Persian series, now also in English, on how LLM systems are built, evaluated and run in production; shared on LinkedIn with 3,000+ followers.',
  },
];

export const awards = [
  {
    year: '2024',
    title: 'First place of 30 teams',
    detail: 'PAN @ CLEF 2024, Generative AI Authorship Verification (BinocularsLLM)',
  },
  {
    year: '2024',
    title: 'Research Ireland doctoral scholarship',
    detail: 'Centre for Research Training in Artificial Intelligence, 2024 – 2027',
  },
  {
    year: '2022',
    title: 'Best approach · first place',
    detail: 'PAN @ CLEF 2022, Authorship Verification shared task',
  },
  {
    year: '2020',
    title: 'Ranked first in MSc cohort',
    detail: 'Malek Ashtar University of Technology',
  },
];

export const news = [
  {
    date: 'Nov 2026',
    text: 'Launched «از ریسرچ تا پروداکشن» (From Research to Production), a series on running LLM systems in production.',
    href: '/writing/',
  },
  {
    date: 'Aug 2026',
    text: 'Started leading an agentic text-to-SQL assistant over Ifac’s 80 GB financial data warehouse.',
  },
  {
    date: 'Jul 2026',
    text: 'PEFT Unlocked published in Artificial Intelligence Review (Springer, Q1).',
    href: 'https://doi.org/10.1007/s10462-026-11620-8',
  },
  {
    date: 'Sep 2024',
    text: 'BinocularsLLM ranked first of 30 teams at PAN @ CLEF 2024.',
    href: 'https://ceur-ws.org/Vol-3740/paper-281.pdf',
  },
  {
    date: 'Jan 2024',
    text: 'Began doctoral research at the University of Limerick (Research Ireland CRT-AI).',
  },
  {
    date: 'Aug 2022',
    text: 'First place in the PAN @ CLEF 2022 Authorship Verification task.',
    href: 'https://ceur-ws.org/Vol-3180/paper-215.pdf',
  },
];
