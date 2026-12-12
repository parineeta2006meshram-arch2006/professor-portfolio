// Central configuration & sample demonstration content for the Professor Portfolio.
export const DYPCOEI_INCUBATION_URL = 'https://www.dypcoei.edu.in/incubation-centre/';

export const PORTFOLIO_ASSETS = {
  portrait: '/src/assets/images/professor_portrait_1797101611754.jpg',
  researchLab: '/src/assets/images/campus_lab_research_1797101612377.jpg',
  seminarRoom: '/src/assets/images/lecture_hall_seminar_1797101612579.jpg',
};

export interface MetricItem {
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  year: string;
  thesis: string;
}

export interface JourneyItem {
  period: string;
  role: string;
  institution: string;
  summary: string;
}

export interface SubjectItem {
  code: string;
  title: string;
  level: 'Undergraduate' | 'Postgraduate' | 'Elective';
  semester: string;
  credits: string;
  description: string;
  syllabusTopics: string[];
  outcomes: string;
}

export interface PublicationItem {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  category: 'Journal' | 'Conference' | 'Books & Patents';
  citations: number;
  doi: string;
  abstract: string;
  bibtex: string;
}

export interface AchievementItem {
  year: string;
  title: string;
  organization: string;
  category: string;
  detail: string;
}

export interface CourseResource {
  id: string;
  courseCode: string;
  title: string;
  format: string;
  updated: string;
  summary: string;
  contentPreview: string[];
}

export interface AnnouncementItem {
  id: string;
  date: string;
  course: string;
  title: string;
  body: string;
}

export const PROFESSOR_PROFILE = {
  name: 'Dr. Arvind Kulkarni',
  shortName: 'Dr. Arvind Kulkarni',
  designation: 'Professor of Computer Science & Intelligent Systems',
  department: 'Department of Computer Engineering',
  institution: 'School of Engineering & Applied Sciences (Sample Academic Profile)',
  tagline:
    'Bridging mathematical foundations with resilient edge intelligence, distributed computing, and studio-driven engineering mentorship.',
  bioLead:
    'With over sixteen years across university classrooms and systems research laboratories, my work investigates how resource-constrained computing platforms can reason reliably, transparently, and energy-efficiently in the physical world.',
  bioParagraphs: [
    'Before joining the faculty as Professor of Computer Engineering, I completed my doctoral research on deterministic scheduling for low-power sensor networks and served as a visiting fellow at European embedded intelligence consortia. My laboratory brings undergraduate and postgraduate scholars together to build real hardware-software prototypes rather than purely theoretical abstractions.',
    'Beyond peer-reviewed scholarship, I remain deeply committed to foundational undergraduate pedagogy—helping students transition from memorizing syntax to designing verifiable architectures from first principles.',
  ],
  office: {
    room: 'Academic Block B, Room 304',
    hours: 'Tue & Thu, 15:00 – 17:00 IST',
    email: 'arvind.kulkarni@academic-demo.edu',
    phone: '+91 (020) 2765-4310',
    location: 'Pune, Maharashtra, India',
  },
};

export const HERO_METRICS: MetricItem[] = [
  {
    value: 16,
    suffix: '+',
    label: 'Years in Academia',
    context: 'Undergraduate & doctoral instruction',
  },
  {
    value: 48,
    suffix: '',
    label: 'Peer-Reviewed Papers',
    context: 'IEEE, ACM & Springer venues',
  },
  {
    value: 14,
    suffix: '',
    label: 'Funded Grants & Patents',
    context: 'Edge AI & embedded systems',
  },
  {
    value: 1850,
    suffix: '+',
    label: 'Students Mentored',
    context: 'Capstone projects & theses',
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'Ph.D.',
    field: 'Computer Science & Engineering',
    institution: 'Indian Institute of Technology Bombay',
    year: '2012',
    thesis: 'Deterministic Task Partitioning for Energy-Constrained Edge Inference Networks',
  },
  {
    degree: 'M.Tech.',
    field: 'Systems & Embedded Computing',
    institution: 'Indian Institute of Science, Bengaluru',
    year: '2008',
    thesis: 'Adaptive Fault-Tolerant Routing in Real-Time Distributed Controllers',
  },
  {
    degree: 'B.E. (Honours)',
    field: 'Computer Engineering',
    institution: 'Savitribai Phule Pune University',
    year: '2006',
    thesis: 'First Rank in University Merit Order · Hardware-Accelerated Packet Inspection',
  },
];

export const ACADEMIC_JOURNEY: JourneyItem[] = [
  {
    period: '2020 – Present',
    role: 'Professor & Head, Systems & Machine Intelligence Lab',
    institution: 'Department of Computer Engineering',
    summary:
      'Directing 12 doctoral and postgraduate researchers working on quantized neural inference, deterministic edge scheduling, and verifiable autonomous systems.',
  },
  {
    period: '2015 – 2020',
    role: 'Associate Professor of Computer Engineering',
    institution: 'School of Engineering & Applied Sciences',
    summary:
      'Redesigned the core Operating Systems and Computer Architecture curriculum around hands-on FPGA and bare-metal laboratory studios.',
  },
  {
    period: '2012 – 2015',
    role: 'Assistant Professor & Postdoctoral Visiting Fellow',
    institution: 'Institute of Computing Systems',
    summary:
      'Established early testbeds for low-power industrial telemetry and published foundational benchmarks on sub-watt machine learning pipelines.',
  },
];

export const SPECIALIZATIONS = [
  {
    index: '01',
    title: 'Edge Machine Intelligence',
    summary:
      'Model compression, integer-only quantization, and hardware-aware neural architecture search for microcontrollers and embedded SoCs.',
    focus: 'Sub-2W Inference · TinyML · Compiler Co-Design',
  },
  {
    index: '02',
    title: 'Distributed & Real-Time Systems',
    summary:
      'Byzantine-resilient consensus protocols, deterministic latency guarantees, and edge-to-cloud orchestration under intermittent connectivity.',
    focus: 'Fault Tolerance · RTOS · Time-Sensitive Networking',
  },
  {
    index: '03',
    title: 'Trustworthy & Explainable AI',
    summary:
      'Formal verification bounds, out-of-distribution robustness, and interpretable decision attribution for safety-critical engineering domains.',
    focus: 'Model Auditing · Robustness Proofs · AI Ethics',
  },
  {
    index: '04',
    title: 'Computer Architecture & Compilers',
    summary:
      'RISC-V vector extensions, memory-hierarchy optimization, and domain-specific intermediate representations for matrix kernels.',
    focus: 'RISC-V · Memory Systems · LLVM Passes',
  },
];

export const SUBJECTS_TAUGHT: SubjectItem[] = [
  {
    code: 'CS-301',
    title: 'Operating Systems & Concurrency',
    level: 'Undergraduate',
    semester: 'Semester V',
    credits: '4 Credits',
    description:
      'Process scheduling, virtual memory, lock-free synchronization, and file system durability taught through a progressive kernel-from-scratch lab series.',
    syllabusTopics: [
      'Process Abstraction, Traps & Context Switching',
      'Multi-Core Scheduling & Priority Inversion Control',
      'Page Tables, TLB Shootdowns & Copy-on-Write Memory',
      'Journaling File Systems & Crash Consistency',
    ],
    outcomes: 'Students implement a preemptive multi-threaded microkernel and benchmark scheduler fairness.',
  },
  {
    code: 'CS-402',
    title: 'Machine Intelligence at the Edge',
    level: 'Elective',
    semester: 'Semester VII',
    credits: '3 Credits',
    description:
      'Designing and deploying deep neural networks under strict SRAM, flash, and thermal envelopes on ARM Cortex-M and RISC-V targets.',
    syllabusTopics: [
      'Post-Training & Quantization-Aware Training (INT8/INT4)',
      'Structured Pruning & Operator Fusion',
      'DMA-Driven Tensor Memory Scheduling',
      'On-Device Continual Calibration & Power Profiling',
    ],
    outcomes: 'Capstone teams deploy sub-10ms vision or acoustic classifiers onto physical microcontroller boards.',
  },
  {
    code: 'CS-610',
    title: 'Distributed Consensus & Fault Tolerance',
    level: 'Postgraduate',
    semester: 'M.Tech. Sem II',
    credits: '4 Credits',
    description:
      'Rigorous analysis of asynchronous network models, state-machine replication, CRDTs, and verified consensus invariants.',
    syllabusTopics: [
      'FLP Impossibility, Logical Clocks & Causal Order',
      'Raft, Multi-Paxos & Leader Lease Protocols',
      'Byzantine Agreement & Threshold Cryptography',
      'TLA+ Formal Modeling of Distributed State',
    ],
    outcomes: 'Scholars verify safety invariants in TLA+ and build a fault-injected replicated key-value store.',
  },
  {
    code: 'CS-204',
    title: 'Computer Organization & RISC-V Architecture',
    level: 'Undergraduate',
    semester: 'Semester IV',
    credits: '4 Credits',
    description:
      'From Boolean logic and pipelined datapaths to branch prediction, cache coherence, and hardware performance counters.',
    syllabusTopics: [
      'RISC-V ISA & Single-Cycle vs. 5-Stage Pipelining',
      'Data Hazards, Forwarding & Speculative Execution',
      'Set-Associative Caches & MESI Coherence',
      'Memory-Mapped I/O & Interrupt Vector Controllers',
    ],
    outcomes: 'Teams synthesize a 5-stage pipelined RISC-V core in Verilog and validate hazard forwarding.',
  },
  {
    code: 'CS-418',
    title: 'Trustworthy & Verifiable AI Systems',
    level: 'Elective',
    semester: 'Semester VIII',
    credits: '3 Credits',
    description:
      'Addressing calibration, adversarial sensitivity, dataset shift, and accountability frameworks in deployed machine learning systems.',
    syllabusTopics: [
      'Uncertainty Quantification & Conformal Prediction',
      'Lipschitz Bounds & Certified Robustness',
      'Algorithmic Fairness Metrics & Causal Auditing',
      'Model Cards, Lineage & Safety Case Documentation',
    ],
    outcomes: 'Students audit a real open-source model and submit a formal robustness & fairness dossier.',
  },
  {
    code: 'CS-624',
    title: 'Research Methodology & Technical Writing',
    level: 'Postgraduate',
    semester: 'M.Tech. Sem I',
    credits: '2 Credits',
    description:
      'Formulating falsifiable hypotheses, designing controlled ablations, ethical experimentation, and clear scientific exposition.',
    syllabusTopics: [
      'Literature Synthesis & Gap Identification',
      'Experimental Rigor, Variance & Statistical Power',
      'Architectural Diagrams & Reproducible Artifacts',
      'Peer Review Etiquette & LaTeX Typesetting',
    ],
    outcomes: 'Each scholar produces a reproducible artifact repository and a conference-format paper draft.',
  },
];

export const TEACHING_PILLARS = [
  {
    number: '01',
    title: 'First-Principles Before Frameworks',
    text: 'Tools and libraries evolve every two years; algorithmic invariants, memory layouts, and mathematical proofs endure across decades. Every course starts from a blank slate before introducing modern abstractions.',
  },
  {
    number: '02',
    title: 'The Classroom as a Design Studio',
    text: 'Lectures are interactive dialogues, not monologues. We dissect real failure post-mortems, trace live memory dumps together, and treat debugging as a disciplined scientific investigation.',
  },
  {
    number: '03',
    title: 'Research-Integrated Undergraduates',
    text: 'Curiosity does not wait for a graduate degree. Second- and third-year students actively co-author papers, test hardware prototypes, and present posters alongside doctoral fellows.',
  },
  {
    number: '04',
    title: 'Engineering with Ethical Accountability',
    text: 'Every architectural trade-off carries human and environmental consequences—from energy consumption in training clusters to fairness in automated inference.',
  },
];

export const RESEARCH_INTERESTS = [
  'Sub-Milliwatt Neural Inference on Microcontrollers',
  'Deterministic Scheduling for Mixed-Criticality Edge Clusters',
  'Hardware-Software Co-Design for Sparse Matrix Kernels',
  'Certified Robustness & Out-of-Distribution Detection in Sensor Streams',
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-1',
    title: 'Cache-Aware Mixed-Precision Quantization for Sub-2W Vision Transformers on Edge SoCs',
    authors: 'A. Kulkarni, R. Deshmukh, and S. Nair',
    venue: 'IEEE Transactions on Embedded Computing Systems',
    year: 2025,
    category: 'Journal',
    citations: 34,
    doi: '10.1109/TECS.2025.04192',
    abstract:
      'We introduce a layer-wise sensitivity allocator that dynamically assigns INT4 and INT8 precisions constrained by on-chip SRAM tile boundaries. Evaluated across three ARM and RISC-V edge boards, the method cuts energy-per-inference by 41% with under 0.6% top-1 accuracy delta.',
    bibtex: `@article{kulkarni2025cacheaware,
  title={Cache-Aware Mixed-Precision Quantization for Sub-2W Vision Transformers on Edge SoCs},
  author={Kulkarni, Arvind and Deshmukh, Rohan and Nair, Sneha},
  journal={IEEE Transactions on Embedded Computing Systems},
  year={2025},
  doi={10.1109/TECS.2025.04192}
}`,
  },
  {
    id: 'pub-2',
    title: 'Byzantine-Resilient Federated Telemetry Under Intermittent Rural Mesh Connectivity',
    authors: 'M. Joshi, A. Kulkarni, and P. Gokhale',
    venue: 'ACM Symposium on Distributed Edge Intelligence (DEI)',
    year: 2024,
    category: 'Conference',
    citations: 52,
    doi: '10.1145/3612041.3612088',
    abstract:
      'Agricultural and environmental sensor meshes suffer frequent packet loss and node drift. We present DriftGuard, a lightweight quorum-based aggregation protocol resilient to up to 30% adversarial or faulty sensor nodes while requiring 3.2x less uplink bandwidth.',
    bibtex: `@inproceedings{joshi2024driftguard,
  title={Byzantine-Resilient Federated Telemetry Under Intermittent Rural Mesh Connectivity},
  author={Joshi, Meera and Kulkarni, Arvind and Gokhale, Pranav},
  booktitle={ACM Symposium on Distributed Edge Intelligence (DEI)},
  year={2024},
  doi={10.1145/3612041.3612088}
}`,
  },
  {
    id: 'pub-3',
    title: 'Certifiable Out-of-Distribution Guardrails for Industrial Acoustic Anomaly Detectors',
    authors: 'A. Kulkarni and V. Subramanian',
    venue: 'Journal of Reliable Autonomous Systems',
    year: 2024,
    category: 'Journal',
    citations: 41,
    doi: '10.1016/j.jras.2024.104812',
    abstract:
      'Deploying acoustic anomaly classifiers on factory floors requires calibrated uncertainty under unseen machinery wear. We derive spectral Lipschitz certificates that trigger safe fallback alerts whenever vibration signatures leave the verified manifold.',
    bibtex: `@article{kulkarni2024certifiable,
  title={Certifiable Out-of-Distribution Guardrails for Industrial Acoustic Anomaly Detectors},
  author={Kulkarni, Arvind and Subramanian, Vidya},
  journal={Journal of Reliable Autonomous Systems},
  year={2024},
  doi={10.1016/j.jras.2024.104812}
}`,
  },
  {
    id: 'pub-4',
    title: 'Deterministic DMA Scheduling for Multi-Tenant TinyML Pipelines (Indian Patent App. #202321048912)',
    authors: 'A. Kulkarni, K. Patwardhan, and T. Bansal',
    venue: 'Office of the Controller General of Patents, Designs & Trade Marks',
    year: 2023,
    category: 'Books & Patents',
    citations: 19,
    doi: 'IN-PAT-202321048912',
    abstract:
      'A hardware-assisted direct memory access arbiter that eliminates bus contention between concurrent sensor acquisition threads and convolutional inference kernels on single-core microcontrollers.',
    bibtex: `@misc{kulkarni2023patentdma,
  title={Deterministic DMA Scheduling for Multi-Tenant TinyML Pipelines},
  author={Kulkarni, Arvind and Patwardhan, Ketan and Bansal, Tanvi},
  year={2023},
  note={Indian Patent Application No. 202321048912}
}`,
  },
  {
    id: 'pub-5',
    title: 'Foundations of Resource-Aware Machine Learning: From Linear Algebra to Silicon',
    authors: 'A. Kulkarni',
    venue: 'Academic Press Monograph Series',
    year: 2022,
    category: 'Books & Patents',
    citations: 128,
    doi: 'ISBN-978-0-12-894120-4',
    abstract:
      'A graduate textbook bridging statistical learning theory, memory hierarchies, fixed-point arithmetic, and energy measurement methodologies for engineers designing sustainable AI systems.',
    bibtex: `@book{kulkarni2022foundations,
  title={Foundations of Resource-Aware Machine Learning: From Linear Algebra to Silicon},
  author={Kulkarni, Arvind},
  publisher={Academic Press Monograph Series},
  year={2022},
  isbn={978-0-12-894120-4}
}`,
  },
  {
    id: 'pub-6',
    title: 'Zero-Copy Tensor Streaming Across Heterogeneous RISC-V Coprocessors',
    authors: 'S. Iyer and A. Kulkarni',
    venue: 'IEEE International Conference on High Performance Edge Computing',
    year: 2022,
    category: 'Conference',
    citations: 67,
    doi: '10.1109/HPEC.2022.991042',
    abstract:
      'Proposes a unified scratchpad ring-buffer ABI that eliminates redundant host-to-accelerator memory copies during streaming audio-visual fusion.',
    bibtex: `@inproceedings{iyer2022zerocopy,
  title={Zero-Copy Tensor Streaming Across Heterogeneous RISC-V Coprocessors},
  author={Iyer, Siddharth and Kulkarni, Arvind},
  booktitle={IEEE International Conference on High Performance Edge Computing},
  year={2022},
  doi={10.1109/HPEC.2022.991042}
}`,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    year: '2025',
    title: 'Distinguished Educator Award in Systems Engineering',
    organization: 'National Society for Engineering Education (Sample Honor)',
    category: 'Teaching Excellence',
    detail: 'Recognized for pioneering studio-based RISC-V and Edge AI undergraduate laboratories adopted across 18 partner colleges.',
  },
  {
    year: '2024',
    title: 'Best Paper Award — Distributed Edge Intelligence Track',
    organization: 'ACM Symposium on Distributed Edge Intelligence',
    category: 'Research Distinction',
    detail: 'Awarded for the DriftGuard federated telemetry paper co-authored with two postgraduate students.',
  },
  {
    year: '2023',
    title: 'Principal Investigator — National Sustainable Edge Computing Grant',
    organization: 'Department of Science & Technology Research Board',
    category: 'Funded Grant',
    detail: 'Secured ₹84 Lakhs over 36 months to establish an open-access low-power IoT & TinyML testbed.',
  },
  {
    year: '2021',
    title: 'Associate Editor, Journal of Embedded & Cyber-Physical Systems',
    organization: 'Editorial Board Appointment',
    category: 'Academic Service',
    detail: 'Overseeing peer review for manuscripts in real-time scheduling, TinyML hardware, and formal verification.',
  },
  {
    year: '2018',
    title: 'Young Faculty Research Fellowship',
    organization: 'Engineering Research Foundation',
    category: 'Fellowship',
    detail: 'Five-year merit fellowship supporting foundational research in fault-tolerant embedded architectures.',
  },
];

export const COURSE_RESOURCES: CourseResource[] = [
  {
    id: 'res-1',
    courseCode: 'CS-301',
    title: 'Lecture Notes 04: Virtual Memory, TLBs & Page Fault Handling',
    format: 'Study Handout · 18 Pages',
    updated: 'Updated Oct 2026',
    summary:
      'Annotated diagrams of multi-level page tables, hardware TLB refills, copy-on-write fork mechanics, and practice kernel tracing exercises.',
    contentPreview: [
      '1. Why Virtual Memory Exists: Isolation, Relocation, and Sparse Address Spaces',
      '2. Anatomy of a 4-Level Sv48 Page Table Entry (Valid, Read, Write, Execute, User bits)',
      '3. TLB Reach & Superpages: Calculating effective memory access time (EMAT) under 98.5% hit rate',
      '4. Exercise Set: Trace copy-on-write page faults during fork() + execve() using QEMU GDB stubs',
    ],
  },
  {
    id: 'res-2',
    courseCode: 'CS-402',
    title: 'Lab Workbook: Quantizing MobileNetV2 to INT8 on Cortex-M7',
    format: 'Lab Manual · 24 Pages',
    updated: 'Updated Nov 2026',
    summary:
      'Step-by-step quantization calibration walkthrough, asymmetric scale/zero-point math, and power measurement with an INA219 shunt sensor.',
    contentPreview: [
      '1. Affine Quantization Mapping: r = S(q - Z) and integer-only MAC accumulation',
      '2. Calibration Dataset Selection: Why 200 stratified samples suffice for activation range clipping',
      '3. Memory Budget Audit: Fitting 320 KB arena buffers inside DTCM SRAM without heap fragmentation',
      '4. Benchmark Checklist: Report latency (ms), peak RAM (KB), energy/frame (mJ), and top-1 delta',
    ],
  },
  {
    id: 'res-3',
    courseCode: 'CS-610',
    title: 'Problem Set 03: Raft Safety Proofs & Network Partition Scenarios',
    format: 'Problem Set · 9 Problems',
    updated: 'Updated Nov 2026',
    summary:
      'Structured exercises analyzing split-brain prevention, term monotonicity, log matching invariants, and TLA+ state invariants.',
    contentPreview: [
      'Problem 1: Construct a 5-node trace demonstrating why a leader cannot commit entries from a previous term by counting replicas alone.',
      'Problem 2: Prove the Log Matching Property inductively over AppendEntries RPCs.',
      'Problem 3: Modify the provided Raft TLA+ spec to allow pre-vote phases and verify ElectionSafety.',
    ],
  },
  {
    id: 'res-4',
    courseCode: 'GENERAL',
    title: 'Undergraduate Capstone & Research Paper Reading Guide',
    format: 'Mentorship Dossier · 12 Pages',
    updated: 'Updated Sep 2026',
    summary:
      'How to run a three-pass paper reading workflow, maintain an engineering lab notebook, and structure reproducible Git repositories.',
    contentPreview: [
      'Pass 1 (10 min): Title, Abstract, Section Headings, Conclusions — decide relevance.',
      'Pass 2 (45 min): Figures, equations, and threat model — annotate assumptions.',
      'Pass 3 (2 hrs): Re-implement core baseline or verify proof edge cases independently.',
    ],
  },
];

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    date: '10 Dec 2026',
    course: 'CS-402 · Edge AI',
    title: 'Hardware Prototype Demo & Oral Viva Schedule Published',
    body: 'Final Edge Intelligence lab demonstrations will be conducted in Block B, Room 304 on 18–19 December. Ensure power-profiling logs and quantized model weights are committed 24 hours prior.',
  },
  {
    id: 'ann-2',
    date: '04 Dec 2026',
    course: 'Research Lab',
    title: 'Spring 2027 Undergraduate Research Apprenticeship Applications Open',
    body: 'Third-year students interested in RISC-V accelerators, TinyML compression, or TLA+ verification may submit a 1-page statement of curiosity via the Contact form before 5 January.',
  },
  {
    id: 'ann-3',
    date: '26 Nov 2026',
    course: 'CS-301 · Operating Systems',
    title: 'Extended Office Hours Prior to End-Semester Examination',
    body: 'Additional walk-in doubt-clearing sessions will run Wednesdays 16:00–18:00 for virtual memory and concurrency synchronization review.',
  },
];

export const USEFUL_LINKS = [
  {
    title: 'IEEE Xplore Digital Library',
    description: 'Access peer-reviewed systems and embedded computing proceedings.',
    url: 'https://ieeexplore.ieee.org/',
  },
  {
    title: 'ACM Digital Library',
    description: 'Archival journals and distributed systems symposia.',
    url: 'https://dl.acm.org/',
  },
  {
    title: 'arXiv Computer Science (cs.DC / cs.LG)',
    description: 'Daily open-access preprints in distributed computing and machine learning.',
    url: 'https://arxiv.org/archive/cs',
  },
  {
    title: 'NPTEL Computer Science Archive',
    description: 'Open IIT/IISc video lectures and foundational engineering coursework.',
    url: 'https://nptel.ac.in/',
  },
];

export const DEVELOPER_CREDITS = [
  'Parth Shahare',
  'Sonakshi Nazarkar',
  'Parineeta Meshram',
];
