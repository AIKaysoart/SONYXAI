import { 
  Video, 
  Users, 
  Lightbulb, 
  Cpu, 
  Music, 
  Palette, 
  Globe, 
  Facebook, 
  Mail, 
  Phone 
} from 'lucide-react';
import { NavItem, ServiceItem, TrainingItem, PortfolioCategory } from './types';

export const PERSONAL_INFO = {
  name: "King Solomon",
  brand: "SONYX AI",
  email: "iamksolo@gmail.com",
  phone: "0553491172",
  facebook: "https://www.facebook.com/Solomoney.online?mibextid=ZbWKwL",
  tiktok: "https://www.tiktok.com/@aikaysoart?_t=8bqQUsY21DB&_r=1",
  drive: "#", // Placeholder
};

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Training", href: "#training" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "AI Animation & Content",
    icon: Video,
    description: "Producing high-end animations, avatars, and music visuals using cutting-edge AI tools.",
  },
  {
    title: "Training for Teams",
    icon: Users,
    description: "Empowering organizations and creative teams with the skills to leverage AI effectively.",
  },
  {
    title: "Business Consulting",
    icon: Lightbulb,
    description: "Strategic implementation of AI to innovate workflows and drive business growth.",
  },
  {
    title: "Integration & Automation",
    icon: Cpu,
    description: "Seamlessly integrating AI tools into existing creative and operational workflows.",
  },
];

export const TRAINING_EXPERIENCE: TrainingItem[] = [
  {
    organization: "Tell It Moms NGO",
    role: "AI Media Training",
    description: "Equipped media teams with AI strategies for impactful storytelling and outreach.",
  },
  {
    organization: "Mount Zion Church Media",
    role: "Creative AI Training",
    description: "Transformed traditional media production with modern AI generation techniques.",
  },
  {
    organization: "Worldwide Word Media",
    role: "AI Creative Coaching",
    description: "Advanced coaching on utilizing generative AI for broadcast and digital media.",
  },
  {
    organization: "GTech Solutions",
    role: "AI Consulting",
    description: "Ongoing consultancy providing strategic technical direction and innovation.",
  },
];

export const WORK_CATEGORIES: PortfolioCategory[] = [
  {
    title: "Motion & Video",
    items: ["AI Animations", "AI Music Videos", "Cinematic Shorts"],
  },
  {
    title: "Digital Identities",
    items: ["AI Avatars", "Virtual Characters", "Brand Mascots"],
  },
  {
    title: "Interactive & Web",
    items: ["AI Web Apps", "Workflow Automation", "Interactive Media"],
  },
  {
    title: "Experimental Art",
    items: ["Generative Art", "Music Visuals", "Concept Design"],
  },
];