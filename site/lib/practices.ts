export type PracticeDetail = {headline:string;introduction:string;overview:string;families:{title:string;description:string;services:string[]}[];solutions:string[];ai:string[];technologies:string[];delivery:string[];support:string;cta:string};
export const practiceDetails:Record<string,PracticeDetail> = {
  "software-engineering": {
    "headline": "Business Applications",
    "introduction": "Enterprise applications, systems integration and business process automation.",
    "overview": "Disconnected applications, manual handoffs and ageing platforms make business change harder. This practice connects operational processes with the systems and information they depend on.",
    "families": [
      {
        "title": "Enterprise applications",
        "description": "Implement and modernise systems for finance, customers, people and operational processes.",
        "services": [
          "ERP and financial management systems",
          "CRM and customer experience platforms",
          "HRMS and human capital management",
          "Procurement and supply chain systems",
          "E-commerce and digital business platforms",
          "Enterprise applications and custom software",
          "Application modernisation and migration"
        ]
      },
      {
        "title": "Systems integration",
        "description": "Connect applications and information across the organisation.",
        "services": [
          "API integration and middleware",
          "Enterprise content and document management"
        ]
      },
      {
        "title": "Business process automation",
        "description": "Digitise repetitive tasks and connect workflows to existing systems.",
        "services": [
          "Digital forms and approvals",
          "Workflow automation",
          "Robotic process automation",
          "Intelligent document processing"
        ]
      }
    ],
    "solutions": [
      "ERP implementation and migration",
      "CRM and HRMS platforms",
      "E-commerce and business applications",
      "Application integration and document management"
    ],
    "ai": [
      "Intelligent ERP workflows can route exceptions for review.",
      "Enterprise copilots can help users retrieve authorised business information.",
      "Document intelligence can extract information for AI-assisted business processes."
    ],
    "technologies": [
      "SAP",
      "Oracle",
      "Microsoft Dynamics 365",
      "Odoo",
      "Zoho"
    ],
    "delivery": [
      "Map business processes and application dependencies.",
      "Define application architecture, migration and integration boundaries.",
      "Configure or build applications and validate business workflows.",
      "Connect APIs, migrate data and test end-to-end processes.",
      "Plan application support, monitoring and ongoing optimisation."
    ],
    "support": "Application support and ongoing optimisation; workflow automation, RPA, document processing and systems orchestration.",
    "cta": "Discuss your enterprise systems"
  },
  "data-ai-automation": {
    "headline": "Data & AI",
    "introduction": "Data lifecycle management, business intelligence, advanced analytics and AI solutions.",
    "overview": "Fragmented data and manual reporting limit the usefulness of analytics and AI. This practice addresses data quality, access, evaluation and the connection between insight and action.",
    "families": [
      {
        "title": "Data lifecycle management",
        "description": "Collect, integrate, store, govern and maintain enterprise data throughout its lifecycle.",
        "services": [
          "Data engineering, ingestion and integration",
          "Enterprise data platforms and lakehouses",
          "Data quality, governance and access",
          "Data retention and archival"
        ]
      },
      {
        "title": "Business intelligence",
        "description": "Make trusted enterprise information available to decision-makers.",
        "services": [
          "Business reporting and dashboards",
          "Self-service analytics",
          "Semantic models and performance indicators"
        ]
      },
      {
        "title": "Advanced analytics",
        "description": "Use quantitative models to support planning and decisions.",
        "services": [
          "Predictive analytics and forecasting",
          "Risk and recommendation analytics",
          "Statistical modelling and machine learning"
        ]
      },
      {
        "title": "AI solutions",
        "description": "Build AI applications for defined business tasks with appropriate evaluation and human oversight.",
        "services": [
          "Generative AI and enterprise AI applications",
          "AI agents and intelligent assistants",
          "Intelligent document processing",
          "MLOps, model evaluation and monitoring",
          "Responsible AI and AI governance"
        ]
      }
    ],
    "solutions": [
      "Enterprise data platforms and lakehouses",
      "Business intelligence dashboards",
      "Enterprise AI assistants",
      "Document intelligence workflows"
    ],
    "ai": [
      "AI agents can assist with defined tasks using authorised enterprise data.",
      "Predictive analytics can inform planning, subject to model evaluation.",
      "Intelligence capabilities support applications, infrastructure operations, security analysis and advisory decisions across the other practices."
    ],
    "technologies": [
      "Microsoft Fabric",
      "Power BI",
      "Databricks",
      "Python",
      "OpenAI",
      "NVIDIA"
    ],
    "delivery": [
      "Identify decisions, data sources and acceptable use.",
      "Design data architecture, governance and evaluation criteria.",
      "Build pipelines, analytics and AI applications.",
      "Integrate intelligence into business systems and workflows.",
      "Plan data operations, model monitoring and ongoing evaluation."
    ],
    "support": "Monitoring and ongoing optimisation; AI agents, intelligent document processing and workflow automation.",
    "cta": "Discuss your data and AI priorities"
  },
  "networking-infrastructure": {
    "headline": "Networking & Infrastructure",
    "introduction": "Enterprise networking, computing, storage and data centre infrastructure.",
    "overview": "Design and deploy the physical technology that connects people, sites and enterprise systems, from network connectivity to compute and storage.",
    "families": [
      {
        "title": "Enterprise networking",
        "description": "Design and deploy reliable connectivity across offices, sites and data centres.",
        "services": [
          "LAN/WAN, wireless and connectivity",
          "Network architecture and deployment",
          "Network monitoring and optimisation"
        ]
      },
      {
        "title": "Computing and storage",
        "description": "Match compute and storage capacity to enterprise workloads.",
        "services": [
          "Enterprise servers, storage and compute",
          "AI-ready infrastructure",
          "Hardware procurement and deployment"
        ]
      },
      {
        "title": "Data centre infrastructure",
        "description": "Modernise on-premises infrastructure with capacity and recovery requirements in mind.",
        "services": [
          "Data centre infrastructure and modernisation",
          "Infrastructure monitoring and optimisation",
          "Backup and infrastructure recovery"
        ]
      },
      {
        "title": "Digital workplace",
        "description": "Deploy endpoint and workplace solutions for staff and their applications.",
        "services": [
          "Digital workplace and endpoint solutions",
          "Workplace connectivity",
          "Endpoint hardware deployment"
        ]
      }
    ],
    "solutions": [
      "Enterprise network deployments",
      "Server and storage environments",
      "Data centre modernisation",
      "Digital workplace solutions"
    ],
    "ai": [
      "AI-ready compute and storage can support intelligent workloads.",
      "Infrastructure monitoring can help identify maintenance and capacity issues."
    ],
    "technologies": [
      "Cisco",
      "HPE",
      "Dell Technologies",
      "Lenovo",
      "NVIDIA"
    ],
    "delivery": [
      "Assess sites, workloads, capacity and operating requirements.",
      "Design network, compute, storage and recovery arrangements.",
      "Deploy networking, servers, storage and workplace equipment.",
      "Integrate connectivity, monitoring and existing systems.",
      "Plan infrastructure support, maintenance and optimisation."
    ],
    "support": "Infrastructure monitoring, maintenance and ongoing optimisation; automated configuration and provisioning.",
    "cta": "Discuss your networking and infrastructure requirements"
  },
  "cloud-infrastructure": {
    "headline": "Cloud & Platforms",
    "introduction": "Cloud infrastructure, migration, application modernisation and platform management.",
    "overview": "Design, migrate and operate the cloud and platform environments that host enterprise applications and intelligent workloads.",
    "families": [
      {
        "title": "Cloud infrastructure",
        "description": "Design workload environments for availability, security and cost requirements.",
        "services": [
          "Public, private, hybrid and multi-cloud environments",
          "Cloud architecture and workload placement",
          "Virtualisation and container platforms"
        ]
      },
      {
        "title": "Cloud migration",
        "description": "Plan and execute workload migration according to operational needs.",
        "services": [
          "Migration assessment and planning",
          "Workload and data migration",
          "Hybrid-cloud integration"
        ]
      },
      {
        "title": "Application modernisation",
        "description": "Modernise how applications are deployed and operated.",
        "services": [
          "Cloud-native application environments",
          "DevOps and CI/CD engineering",
          "Containerisation and orchestration"
        ]
      },
      {
        "title": "Platform management",
        "description": "Define operational visibility, reliability and recovery requirements.",
        "services": [
          "Platform engineering and automated provisioning",
          "Cloud monitoring and optimisation",
          "Backup and cloud recovery"
        ]
      }
    ],
    "solutions": [
      "Cloud migration and hybrid environments",
      "Private cloud and virtualisation",
      "Container platforms and delivery pipelines",
      "Cloud operations and optimisation"
    ],
    "ai": [
      "Cloud platforms can provide scalable capacity for AI workloads.",
      "AI workload deployment requires appropriate compute, data access and operational controls.",
      "Intelligent monitoring can support cloud maintenance and exception handling."
    ],
    "technologies": [
      "Microsoft Azure",
      "AWS",
      "Google Cloud",
      "Docker",
      "Kubernetes",
      "NVIDIA"
    ],
    "delivery": [
      "Assess application workloads and operating requirements.",
      "Design cloud environments, migration and recovery arrangements.",
      "Deploy cloud platforms and configure delivery pipelines.",
      "Migrate workloads and integrate identity, networking and monitoring.",
      "Plan platform operations, monitoring and optimisation."
    ],
    "support": "Cloud operations, monitoring and ongoing optimisation; automated provisioning and systems orchestration.",
    "cta": "Discuss your cloud and platform requirements"
  },
  "cybersecurity-resilience": {
    "headline": "Cybersecurity",
    "introduction": "Security assessment, cyber defence, threat management and cyber resilience.",
    "overview": "Security gaps across identities, endpoints and infrastructure can expose business operations. This practice brings protection, risk assessment and recovery planning into the same technology architecture.",
    "families": [
      {
        "title": "Security assessment",
        "description": "Identify risks and control gaps through security review and testing.",
        "services": [
          "Cybersecurity architecture and assessments",
          "Vulnerability assessment and security testing",
          "Governance, risk and compliance"
        ]
      },
      {
        "title": "Cyber defence",
        "description": "Align protection controls across users, networks, applications and information.",
        "services": [
          "Network and perimeter security",
          "Identity and access management",
          "Cloud and application security",
          "Endpoint and email protection",
          "Data protection and security controls"
        ]
      },
      {
        "title": "Threat management",
        "description": "Define monitoring and response solutions; operating coverage is agreed for each engagement.",
        "services": [
          "Security monitoring and threat detection",
          "Incident response solutions",
          "Security workflow automation"
        ]
      },
      {
        "title": "Cyber resilience",
        "description": "Plan and test recovery arrangements to reduce the impact of disruption.",
        "services": [
          "Backup and disaster recovery",
          "Business continuity"
        ]
      }
    ],
    "solutions": [
      "Identity and access management solutions",
      "Network, cloud and endpoint protection",
      "Security monitoring and response workflows",
      "Backup and disaster recovery planning"
    ],
    "ai": [
      "AI-assisted threat analysis can help prioritise signals for human investigation.",
      "Security workflow automation can coordinate defined response steps.",
      "Intelligent monitoring can support analysis across systems and infrastructure."
    ],
    "technologies": [
      "Microsoft Security",
      "Fortinet",
      "Cisco",
      "Cloud-native security platforms"
    ],
    "delivery": [
      "Assess assets, risks, current controls and continuity requirements.",
      "Design security architecture and governance priorities.",
      "Implement and validate agreed protection controls.",
      "Integrate identity, monitoring and response workflows.",
      "Define support, control review and recovery testing arrangements."
    ],
    "support": "Monitoring, infrastructure support and ongoing optimisation; security workflow automation and systems orchestration within agreed controls.",
    "cta": "Discuss your security and resilience priorities"
  },
  "technology-advisory": {
    "headline": "IT Advisory & Support",
    "introduction": "Technology consulting, IT procurement, managed services and technical support.",
    "overview": "Help organisations evaluate technology options, plan delivery, procure solutions and define the ongoing support they need.",
    "families": [
      {
        "title": "Technology consulting",
        "description": "Translate business priorities and technology requirements into practical plans.",
        "services": [
          "IT and enterprise technology strategy",
          "Enterprise architecture",
          "Digital transformation planning",
          "Technology assessments and roadmaps",
          "AI readiness and transformation strategy",
          "Data strategy and governance",
          "Cybersecurity maturity and resilience planning",
          "IT governance and project delivery advisory"
        ]
      },
      {
        "title": "IT procurement",
        "description": "Evaluate and select technology against business needs and operating costs.",
        "services": [
          "ERP and enterprise software selection",
          "Cloud and infrastructure strategy",
          "Technology procurement and vendor evaluation",
          "Technology investment and licensing optimisation"
        ]
      },
      {
        "title": "Managed services",
        "description": "Coordinate agreed ongoing operation and optimisation across RBC practices.",
        "services": [
          "Technology operations and monitoring",
          "Maintenance and service improvement planning",
          "Service-level and support arrangements"
        ]
      },
      {
        "title": "Technical support",
        "description": "Provide technical assistance and coordinate escalation within the agreed scope.",
        "services": [
          "Application and infrastructure support",
          "Troubleshooting and incident coordination",
          "Technical handover and documentation"
        ]
      }
    ],
    "solutions": [
      "Enterprise technology assessments and roadmaps",
      "Technology selection and procurement",
      "Managed service arrangements",
      "Technical support and maintenance"
    ],
    "ai": [
      "AI adoption roadmaps can sequence use cases against readiness and business priorities.",
      "Operating-model transformation considers people, controls and accountability alongside technology.",
      "AI governance and enterprise architecture can define the foundations for intelligent operations."
    ],
    "technologies": [
      "Microsoft",
      "AWS",
      "Google Cloud",
      "SAP",
      "Oracle",
      "Odoo",
      "Zoho"
    ],
    "delivery": [
      "Assess business priorities, technology maturity and constraints.",
      "Develop target architecture and decision criteria.",
      "Translate strategy into implementation plans and procurement requirements.",
      "Align delivery workstreams and integration dependencies.",
      "Define governance, support responsibilities and roadmap reviews."
    ],
    "support": "Managed services and technical support are delivered across practices within the agreed service scope.",
    "cta": "Discuss your IT advisory and support requirements"
  }
};
