import {
  Home,
  Luggage,
  Map,
  Newspaper,
  MapPin,
  Users,
  MessageCircle,
  Bell,
  User,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Pages not built yet stay visible but non-interactive with a "coming soon" badge — never a dead link. */
  enabled: boolean;
  /** Shown in the compact mobile bottom bar. */
  inBottomNav?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/home", label: "হোম", icon: Home, enabled: true, inBottomNav: true },
  { href: "/trips", label: "আমার ভ্রমণ", icon: Luggage, enabled: false, inBottomNav: true },
  { href: "/map", label: "মানচিত্র", icon: Map, enabled: false },
  { href: "/feed", label: "ট্রাভেল ফিড", icon: Newspaper, enabled: false, inBottomNav: true },
  { href: "/places", label: "জায়গাসমূহ", icon: MapPin, enabled: false },
  { href: "/friends", label: "বন্ধুরা", icon: Users, enabled: false },
  { href: "/messages", label: "মেসেজ", icon: MessageCircle, enabled: false },
  { href: "/notifications", label: "নোটিফিকেশন", icon: Bell, enabled: false },
  { href: "/profile", label: "প্রোফাইল", icon: User, enabled: true, inBottomNav: true },
];
