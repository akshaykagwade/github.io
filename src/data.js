export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" }
];

export const stats = [
  { value: "6+", label: "years building enterprise backend systems" },
  { value: "15+", label: "hotfix releases delivered for critical clients" },
  { value: "50+", label: "users helped through license automation" }
];

export const profile = [
  ["Role", "Software Engineer II"],
  ["Domain", "Financial risk management"],
  ["Focus", "Backend, distributed systems, cloud"],
  ["Location", "Pune, India"]
];

export const highlights = [
  {
    title: "Backend Depth",
    text: "Java, Spring MVC, JPA, Hibernate, REST APIs, microservices, and messaging."
  },
  {
    title: "Delivery Mindset",
    text: "Planning, design docs, releases, hotfixes, client support, and junior mentoring."
  },
  {
    title: "Systems Impact",
    text: "Reduced reconciliation discrepancies and cut CI runtime from 5-6 hours to under 2.5 hours."
  }
];

export const skillGroups = [
  {
    title: "Languages & Backend",
    caption: "Core engineering stack",
    skills: [
      ["Java", 95],
      ["Spring MVC / Spring Data JPA", 90],
      ["REST APIs & Microservices", 88],
      ["Python", 78]
    ]
  },
  {
    title: "Data & Infrastructure",
    caption: "Persistence, cloud, messaging",
    skills: [
      ["PostgreSQL / Oracle / MSSQL", 86],
      ["AWS EC2 / S3 / Lambda", 78],
      ["JMS / ActiveMQ / Webhooks", 82],
      ["Elasticsearch / Hazelcast", 72]
    ]
  },
  {
    title: "DevOps & Delivery",
    caption: "Release and automation tooling",
    skills: [
      ["Jenkins & Groovy", 88],
      ["Docker", 78],
      ["Git / Maven / SonarQube", 84],
      ["CI/CD Pipeline Automation", 90]
    ]
  },
  {
    title: "Adjacent Capabilities",
    caption: "Frontend, AI, and emerging tech",
    skills: [
      ["ReactJS / AngularJS / HTML / CSS", 68],
      ["RAG / Vector Embeddings", 72],
      ["Scikit-learn / NumPy / Pandas", 70],
      ["Solidity / Ganache / Web3", 62]
    ]
  }
];

export const journey = [
  {
    date: "Jun 2019 - Present",
    title: "Software Engineer II - ION Group",
    meta: "Pune, India",
    points: [
      "Owned the full software development lifecycle for an enterprise-grade financial risk management platform across multiple large enterprise clients.",
      "Designed and delivered a distributed pricing and valuation engine for 5+ complex financial instrument types across monthly, daily, and hourly granularities.",
      "Reduced per-client reconciliation discrepancies from hundreds to near-zero through high-accuracy calculation engine work.",
      "Led PostgreSQL migration for a core backend service while coordinating across 3 dependent library teams and parallel infrastructure changes.",
      "Optimized a Jenkins-based reconciliation CI pipeline, reducing runtime from 5-6 hours to under 2.5 hours.",
      "Delivered 15+ hotfix releases for critical production incidents, including data calculation discrepancies and transaction edge cases."
    ],
    tags: ["Java", "Spring", "Distributed Systems", "ActiveMQ", "PostgreSQL", "AWS", "Jenkins", "Docker"]
  },
  {
    date: "2015 - 2019",
    title: "Technical Events Lead - IEEE Credenz & INC, PICT",
    meta: "Community leadership and technical event execution",
    points: [
      "Organized flagship technical events and robotics workshops across student chapters of 500+ participants.",
      "Built a cross-team technical community that became a recurring institution-level programme."
    ],
    tags: ["Leadership", "Technical Events", "Robotics Workshops"]
  }
];

export const projects = [
  {
    kicker: "Internal Hackathon - 1st Place - Apr 2025",
    title: "License Manager Tool",
    points: [
      "Built a full-stack role-based web app mapping software features to underlying license components.",
      "Automated secure license generation and management for 3 distinct user roles.",
      "Eliminated manual license handling for a team of 50+."
    ],
    tags: ["Full Stack", "Role-Based Access", "Automation"]
  },
  {
    kicker: "Internal Hackathon - Apr 2024",
    title: "Blockchain Trading Prototype",
    points: [
      "Architected an immutable, multi-counterparty trade verification system using blockchain smart contracts.",
      "Demonstrated enterprise applicability of Web3 primitives in financial workflows."
    ],
    tags: ["Solidity", "Ganache", "JavaScript", "CTRM Web 3.0"]
  },
  {
    kicker: "AI Enablement",
    title: "RAG over Product Knowledge",
    points: [
      "Proposed and demonstrated a Retrieval-Augmented Generation use case over 30+ years of product documentation and issue history.",
      "The concept was subsequently adopted organization-wide using Copilot."
    ],
    tags: ["RAG", "Vector Embeddings", "Copilot"]
  },
  {
    kicker: "Cloud & Performance",
    title: "Automated Performance Benchmarking Lab",
    points: [
      "Engineered an AWS-based lab for API regression testing across PRE and POST upgrade environments.",
      "Replaced a legacy pipeline and enabled parallel execution across 3 machines."
    ],
    tags: ["AWS", "API Testing", "Regression"]
  }
];

export const education = [
  {
    year: "2019",
    title: "B.Tech, Electronics and Telecommunication",
    detail: "Pune Institute of Computer Technology, Pune",
    score: "CGPA: 9.06 / 10"
  },
  {
    year: "2015",
    title: "Higher Secondary Certificate",
    detail: "Vivekanand College, Kolhapur",
    score: "86.8%"
  },
  {
    year: "2013",
    title: "Secondary School Certificate",
    detail: "Private High School, Kolhapur",
    score: "94.3%"
  }
];

export const contact = {
  phone: "+91-9921221572",
  phoneHref: "tel:+919921221572",
  email: "iamakshaykagwade@gmail.com",
  emailHref: "mailto:iamakshaykagwade@gmail.com",
  linkedin: "linkedin.com/in/akshay-kagwade",
  linkedinHref: "https://linkedin.com/in/akshay-kagwade",
  location: "Pune, India"
};
