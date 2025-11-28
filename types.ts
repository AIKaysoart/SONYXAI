import { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  icon: LucideIcon;
  description: string;
}

export interface TrainingItem {
  organization: string;
  role: string;
  description: string;
}

export interface PortfolioCategory {
  title: string;
  items: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: LucideIcon;
}