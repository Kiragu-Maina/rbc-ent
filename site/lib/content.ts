export const company = {name:'RBC Enterprise Limited', shortName:'RBC Enterprise', email:'support@rbc-ent.com', location:'Nairobi, Kenya', founded:'2020', url:'https://rbc-ent.com'};
export const services = [
  {
    "number": "01",
    "slug": "software-engineering",
    "title": "Business Applications",
    "discipline": "RBC Enterprise Systems",
    "line": "Built around your business.",
    "description": "Enterprise applications, systems integration and business process automation.",
    "capabilities": [
      "ERP, CRM and HRMS",
      "E-commerce and custom business applications",
      "Systems integration and APIs",
      "Business process automation"
    ],
    "technologies": [
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "Python",
      "Go",
      "React Native",
      "Flutter"
    ],
    "challenge": "When the tools no longer fit the work.",
    "problem": "Disconnected applications create duplicate work. Legacy platforms make changes expensive. A product idea needs more than a prototype to become a dependable business system.",
    "approach": "We map the workflows, data boundaries and integration points before deciding what to build. Then we engineer the application in usable increments, with testing and maintainability built into delivery.",
    "outputs": [
      "Application and integration architecture",
      "Web and mobile business applications",
      "Documented APIs and service interfaces",
      "Migration, testing and deployment plans"
    ],
    "questions": [
      "Which workflows are constrained by your current tools?",
      "What needs to connect with your existing systems?",
      "Who will operate and maintain the application?"
    ]
  },
  {
    "number": "02",
    "slug": "data-ai-automation",
    "title": "Data & AI",
    "discipline": "RBC Intelligence",
    "line": "Information that becomes action.",
    "description": "Data lifecycle management, business intelligence, advanced analytics and AI solutions.",
    "capabilities": [
      "Enterprise data platforms",
      "Business intelligence and reporting",
      "Predictive analytics",
      "AI agents and assistants",
      "Intelligent document processing"
    ],
    "technologies": [
      "Python",
      "ETL",
      "MLOps",
      "RAG",
      "LLM integration"
    ],
    "challenge": "Good decisions need dependable information.",
    "problem": "Reporting often starts with manual exports. Knowledge sits across documents and systems. Repetitive processing absorbs time that teams could spend on higher-value work.",
    "approach": "We start with the data and the decision. We design the pipeline, access controls and evaluation criteria, then introduce analytics or AI where it serves a defined workflow. Human review remains part of the design where the work calls for it.",
    "outputs": [
      "Data ingestion and transformation pipelines",
      "Analytics and reporting layers",
      "Retrieval-augmented knowledge tools",
      "Document and workflow automation"
    ],
    "questions": [
      "Where does the information live, and who can access it?",
      "Which decisions or tasks should become easier?",
      "How will we evaluate correctness and usefulness?"
    ]
  },
  {
    "number": "03",
    "slug": "networking-infrastructure",
    "title": "Networking & Infrastructure",
    "discipline": "RBC Infrastructure",
    "line": "Reliable infrastructure and connectivity.",
    "description": "Enterprise networking, computing, storage and data centre infrastructure.",
    "capabilities": [
      "Enterprise networking and connectivity",
      "Servers and storage",
      "Data centre modernisation",
      "Digital workplace solutions"
    ],
    "technologies": [
      "Cisco",
      "HPE",
      "Dell Technologies",
      "Lenovo",
      "NVIDIA"
    ],
    "challenge": "Reliable networks and infrastructure.",
    "problem": "Disconnected sites, ageing hardware and capacity limits affect the systems staff depend on.",
    "approach": "Assess connectivity and capacity, design and deploy the right hardware, and plan monitoring and recovery.",
    "outputs": [
      "Network architecture",
      "Server and storage design",
      "Deployment and support plans"
    ],
    "questions": [
      "Which sites and users need connectivity?",
      "What capacity do the workloads need?",
      "How should outages be handled?"
    ]
  },
  {
    "number": "04",
    "slug": "cloud-infrastructure",
    "title": "Cloud & Platforms",
    "discipline": "RBC Cloud & Platforms",
    "line": "A foundation for what comes next.",
    "description": "Cloud infrastructure, migration, application modernisation and platform management.",
    "capabilities": [
      "Hybrid and multi-cloud environments",
      "Cloud migration",
      "Container platforms and virtualisation",
      "DevOps and platform management"
    ],
    "technologies": [
      "AWS",
      "Google Cloud",
      "Docker",
      "Kubernetes",
      "CI/CD"
    ],
    "challenge": "Your infrastructure should support change.",
    "problem": "Manual deployments introduce uncertainty. Growing applications outpace their infrastructure. Moving to the cloud requires decisions about cost, security, availability and day-to-day operations.",
    "approach": "We assess the workloads and operating requirements before choosing the architecture. We automate deployment, define the environments and plan how the platform will be observed, maintained and recovered.",
    "outputs": [
      "Cloud and environment architecture",
      "Containerisation and orchestration",
      "Automated build and deployment pipelines",
      "Operational documentation and handover"
    ],
    "questions": [
      "What availability does each workload actually need?",
      "Which deployments and operations can be automated?",
      "What budget and internal capacity should the platform fit?"
    ]
  },
  {
    "number": "05",
    "slug": "cybersecurity-resilience",
    "title": "Cybersecurity",
    "discipline": "RBC Cybersecurity & Resilience",
    "line": "",
    "description": "Security assessment, cyber defence, threat management and cyber resilience.",
    "capabilities": [
      "Security assessments and testing",
      "Identity, network and application security",
      "Threat detection and response",
      "Backup and disaster recovery"
    ],
    "technologies": [],
    "challenge": "",
    "problem": "",
    "approach": "",
    "outputs": [],
    "questions": []
  },
  {
    "number": "06",
    "slug": "technology-advisory",
    "title": "IT Advisory & Support",
    "discipline": "RBC Advisory",
    "line": "Clearer decisions. Better experiences.",
    "description": "Technology consulting, IT procurement, managed services and technical support.",
    "capabilities": [
      "IT strategy and enterprise architecture",
      "Technology selection and procurement",
      "Managed services",
      "Technical support"
    ],
    "technologies": [
      "Figma",
      "Design systems",
      "Prototyping",
      "Accessibility"
    ],
    "challenge": "Start with the right problem.",
    "problem": "A long list of technology options rarely produces a clear plan. Teams need to understand what to improve, what to preserve and how the proposed changes will affect the people doing the work.",
    "approach": "We work through the operating context with your team. We map processes, test assumptions through prototypes and translate priorities into an architecture and an achievable delivery roadmap.",
    "outputs": [
      "Technology assessment and delivery roadmap",
      "Solution and integration architecture",
      "Product prototypes and design systems",
      "Workflow and experience improvement plans"
    ],
    "questions": [
      "What business change are you trying to make?",
      "Where do users encounter friction today?",
      "Which decisions need evidence before you commit?"
    ]
  }
] as const;
export type Service = (typeof services)[number];
export const processSteps = [
 ['Understand','Get close to the problem.','We examine the workflows, constraints and people behind the brief.'],
 ['Architect','Give complexity a structure.','We define the system, data and infrastructure decisions that shape delivery.'],
 ['Engineer','Build. Connect. Test.','We develop in increments and integrate with the systems already in place.'],
 ['Deploy','Make the move with care.','We plan the release, validate the application and prepare the team to operate it.'],
 ['Improve','Keep the system useful.','We refine the platform as business needs and technical requirements evolve.'],
] as const;
export const industries = [['Telecommunications','Connected services. Complex operations.'],['Real estate','People, properties and information.'],['Media','Content, platforms and digital experiences.'],['Enterprise services','The systems behind everyday business.']] as const;
export type CaseStudy = {slug:string;title:string;industry:string;challenge:string;solution:string;outcome:string;capabilities:string[];approved:boolean};
export const caseStudies:CaseStudy[]=[];
// Complete and approve before publication; drafts never appear publicly.
export const caseStudyDraft:CaseStudy={slug:'',title:'',industry:'',challenge:'',solution:'',outcome:'',capabilities:[],approved:false};
export type Insight = {slug:string;title:string;author:string;publishedAt:string;body:string;approved:boolean};
export const insights:Insight[]=[];
