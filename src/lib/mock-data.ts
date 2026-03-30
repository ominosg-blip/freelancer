export interface Job {
  id: string;
  title: string;
  description: string;
  budget: string;
  skills: string[];
  clientName: string;
  clientAvatar: string;
  postedAt: string;
}

export interface Freelancer {
  id: string;
  name: string;
  role: string;
  hourlyRate: string;
  skills: string[];
  avatar: string;
  rating: number;
  jobsCompleted: number;
}

export const MOCK_JOBS: Job[] = [
  {
    id: "job-1",
    title: "Senior Full Stack Dev for AI SaaS",
    description: "Looking for an experienced developer to build out the frontend and backend of our new AI-powered document analysis tool. Must have experience with Next.js, OpenAI API, and PostgreSQL.",
    budget: "$3,000 - $5,000",
    skills: ["Next.js", "React", "Node.js", "OpenAI", "PostgreSQL"],
    clientName: "Alex Mercer",
    clientAvatar: "AM",
    postedAt: "2h ago",
  },
  {
    id: "job-2",
    title: "UI/UX Designer for FinTech Mobile App",
    description: "Need a modern, premium dark-mode design for a new cryptocurrency wallet app. We want smooth micro-interactions and a dashboard that feels highly professional.",
    budget: "$800 - $1,500",
    skills: ["Figma", "UI Design", "UX Research", "Mobile App"],
    clientName: "Sarah Chen",
    clientAvatar: "SC",
    postedAt: "5h ago",
  },
  {
    id: "job-3",
    title: "SEO Content Writer for Tech Blog",
    description: "Seeking a writer who understands coding and software development to write 5 long-form SEO optimized articles per month for our developer blog.",
    budget: "$400/article",
    skills: ["Copywriting", "SEO", "Technical Writing", "B2B"],
    clientName: "TechNova Inc.",
    clientAvatar: "TN",
    postedAt: "1d ago",
  },
  {
    id: "job-4",
    title: "Smart Contract Auditor for DeFi Protocol",
    description: "Need an experienced Solidity developer to audit our staking and lending smart contracts before mainnet launch based on standard security practices.",
    budget: "$5,000 - $10,000",
    skills: ["Solidity", "Smart Contracts", "Security Audit", "Web3"],
    clientName: "DeFi Labs",
    clientAvatar: "DL",
    postedAt: "2d ago",
  }
];

export const MOCK_FREELANCERS: Freelancer[] = [
  {
    id: "f-1",
    name: "Elena Rodriguez",
    role: "Senior Product Designer",
    hourlyRate: "$65/hr",
    skills: ["Figma", "Design Systems", "Prototyping", "User Research"],
    avatar: "ER",
    rating: 4.9,
    jobsCompleted: 34,
  },
  {
    id: "f-2",
    name: "Marcus Johnson",
    role: "Full Stack Engineer",
    hourlyRate: "$85/hr",
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    avatar: "MJ",
    rating: 5.0,
    jobsCompleted: 89,
  },
  {
    id: "f-3",
    name: "Sophia Lee",
    role: "Brand Identity Specialist",
    hourlyRate: "$50/hr",
    skills: ["Illustrator", "Logo Design", "Brand Guidelines", "Typography"],
    avatar: "SL",
    rating: 4.8,
    jobsCompleted: 112,
  },
  {
    id: "f-4",
    name: "David Kim",
    role: "Data Scientist",
    hourlyRate: "$95/hr",
    skills: ["Python", "Machine Learning", "PyTorch", "Data Visualization"],
    avatar: "DK",
    rating: 4.9,
    jobsCompleted: 45,
  }
];
