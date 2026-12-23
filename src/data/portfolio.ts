import type { LucideIcon } from "lucide-react";
import {
  Calendar,
  Database,
  FileText,
  Globe,
  Headphones,
  Mail,
  MessageCircle,
  MessageSquare,
  Monitor,
  Phone,
  Users,
  Video,
  Wrench,
} from "lucide-react";

export type ServiceItem = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
};

export type ToolItem = {
  icon: LucideIcon;
  name: string;
};

export type EducationItem = {
  title: string;
  meta: string;
  primary: boolean;
};

export type ChannelItem = {
  label: string;
  icon: LucideIcon;
};

export const PROFILE = {
  brandName: "Heritage",
  fullName: "Heritage Isaac",
  email: "dipedeji@gmail.com",
  phoneDisplay: "07059804235",
  phoneHref: "tel:+2347059804235",
  portfolioUrl: "https://heritage-portfolio-zeta.vercel.app/",
  availabilityBadge: "Available for support & IT roles",
  heroHeadlineLine1: "Customer & Tech",
  heroHeadlineAccent: "Support",
  heroHeadlineTail: "Built",
  heroHeadlineLine3: "On Resolution.",
  heroSummary:
    "I’m Heritage Isaac — a Customer Service and Technical Support professional with 3+ years of experience supporting customers and resolving issues across fintech, digital payment, and educational technology environments. Experienced in handling failed transactions, delayed transfers, payment discrepancies, portal complaints, and technical escalations. Currently coordinating frontline support and specialist engineering teams for a university eCampus platform, while working with payment gateway providers to investigate issues and follow them through to resolution.",
  yearsLabel: "3+ Yrs",
  yearsSublabel: "Support & Ops",
  marqueeRoles: [
    "Customer Service",
    "Technical Support Lead",
    "Payment Escalations",
    "CRM & IT Operations",
  ],
} as const;

export const SERVICES: ServiceItem[] = [
  {
    icon: Headphones,
    title: "Customer Service & Escalations",
    desc: "Inbound and outbound support across phone, email, and CRM queues—turning failed transfers and urgent tickets into clear outcomes.",
  },
  {
    icon: Wrench,
    title: "Technical & Portal Support",
    desc: "Triaging bugs, portal access problems, and account discrepancies alongside software, network, and DevOps engineering teams.",
  },
  {
    icon: Database,
    title: "Payment Discrepancy Resolution",
    desc: "Investigating failed, expired, mismatched, duplicate, and delayed transactions across payment gateways and agency POS channels.",
  },
  {
    icon: Users,
    title: "Cross-Team Coordination",
    desc: "Coordinating frontline support personnel, specialist engineers, academic departments, and payment gateway providers through to resolution.",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Customer & IT Support Lead (Onsite)",
    company: "Toltem Tech Intl, Ltd",
    location: "Ondo State, Nigeria",
    period: "Jan 2026 — Present",
    bullets: [
      "Lead technical support and operations for IT projects, including a statewide ID card project covering 800+ schools and 170,000+ students in Ondo State.",
      "Provide IT support for the registration and coordination of statewide examinations.",
      "Lead technical support operations for the RUGIPO eCampus portal, coordinating 10 frontline support personnel: 5 onsite and 5 remote.",
      "Coordinate with 10 software engineers, including 5 focused on the portal and 5 on the payment gateway, to investigate and resolve escalated technical issues.",
      "Serve as the communication link between frontline support, engineering teams, and payment gateway providers, following transaction, integration, and platform issues through to resolution.",
    ],
  },
  {
    role: "Customer & IT Support (Remote)",
    company: "Appiawave, Nigeria",
    location: "Remote, Nigeria",
    period: "Sept 2026 — Present",
    bullets: [
      "Attended to and tracked 300+ payment-related complaints through an in-house CRM tool (crm.appiawave.online) used to log failed, expired, mismatched, and duplicate transactions for a payment gateway.",
      "Resolved 171 cases, escalated 77 for further technical intervention, and monitored 52 others recorded as rejected, under review, or requiring clarification.",
      "Provided feedback to complainants and followed up on reported issues, keeping customers informed of their case status.",
    ],
  },
  {
    role: "IT Support",
    company: "Venite University, Iloro Ekiti",
    location: "Iloro Ekiti, Nigeria",
    period: "Nov 2023 — Jan 2026",
    bullets: [
      "Attended to parents' and students' complaints about the university portal and admissions, resolving issues and directing them to the right department.",
      "Worked with network and DevOps engineers to set up a 320-capacity JAMB-accredited computer-based test (CBT) centre, supporting 2,500+ students through registration and examinations.",
      "Liaised between academic departments to keep scheduling accurate and information reaching students and staff on time.",
    ],
  },
  {
    role: "Customer Support Intern (Onsite)",
    company: "Fountainpay, Nigeria",
    location: "Nigeria (Onsite)",
    period: "Apr 2023 — Oct 2023",
    bullets: [
      "Provided customer support, attending to customer issues and escalating them to technical engineers for resolution.",
      "Handled issues involving mismatched payments and failed transactions on the payment gateway.",
      "Handled delayed transfers, both inflow and outflow, on the agency banking POS.",
    ],
  },
];

export const SKILLS: string[] = [
  "Customer Service",
  "Complaint Handling",
  "Issue Resolution",
  "Escalation Management",
  "Inbound & Outbound Support",
  "CSAT Tracking",
  "Incident Triage",
  "CRM Platforms",
  "Payment Reconciliation",
  "Account & Access Support",
  "Troubleshooting",
  "Technical Documentation",
  "Stakeholder Communication",
  "Problem Solving",
  "Active Listening & Empathy",
  "Time Management",
  "Team Collaboration",
];

export const TOOLS: ToolItem[] = [
  { icon: Monitor, name: "Microsoft Office Suite" },
  { icon: Globe, name: "Google Workspace" },
  { icon: MessageSquare, name: "Slack" },
  { icon: Video, name: "Zoom" },
  { icon: Database, name: "Brevo" },
  { icon: FileText, name: "Notion" },
  { icon: Mail, name: "Email Platforms" },
  { icon: Calendar, name: "Scheduling Tools" },
];

export const EDUCATION_AND_CERTS: EducationItem[] = [
  {
    title: "BSc Anatomy",
    meta: "University of Medical Sciences, Ondo City · 2020",
    primary: true,
  },
  {
    title: "MBA (in progress)",
    meta: "Miva Open University, Abuja · 2027",
    primary: true,
  },
  {
    title: "Technical Product Management",
    meta: "LinkedIn · 2026",
    primary: false,
  },
  {
    title: "Technical Writing",
    meta: "Apt Learn · 2025",
    primary: false,
  },
  {
    title: "Soft Skills Training",
    meta: "Jobberman Nigeria · 2022",
    primary: false,
  },
];

export const CHANNELS: ChannelItem[] = [
  { label: "Phone — inbound & outbound resolution calls", icon: Phone },
  { label: "Email — escalations, feedback & status follow-ups", icon: Mail },
  { label: "In-House CRM & Issue Trackers", icon: Database },
  { label: "Live Chat & Helpdesk", icon: MessageSquare },
  { label: "WhatsApp", icon: MessageCircle },
  { label: "In-person & On-Campus Operations", icon: Users },
];

export const LAGOS_LOCATIONS: string[] = ["Ikorodu", "Ikeja", "Yaba", "Maryland"];
