import { Gem, Users, Building2, Plane } from "lucide-react";
import type { Service, PortfolioItem, ProcessStep, Review, NavItem } from "./types";

export const navItems: NavItem[] = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#process", label: "Process" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export const services: Service[] = [
  {
    icon: Gem,
    title: "Luxury Weddings",
    description: "A full year of planning distilled into one flawless day.",
  },
  {
    icon: Users,
    title: "Private Events",
    description: "Milestone birthdays, anniversaries, and gatherings worth remembering.",
  },
  {
    icon: Building2,
    title: "Corporate Events",
    description: "Brand launches and executive gatherings, handled with precision.",
  },
  {
    icon: Plane,
    title: "Destination Events",
    description: "Villas in Tuscany, islands in the Aegean — celebrations without borders.",
  },
];

// Grid spans compose a magazine-style, asymmetric layout on desktop
// (12-column grid) and stack cleanly on mobile.
export const portfolioItems: PortfolioItem[] = [
  {
    id: "amalfi-wedding",
    title: "A Wedding on the Amalfi Coast",
    category: "Luxury Wedding",
    location: "Amalfi, Italy",
    image: "/images/portfolio-1.jpg",
    span: "lg:col-span-7",
    aspect: "aspect-[4/5]",
  },
  {
    id: "warsaw-gala",
    title: "Twenty-Year Foundation Gala",
    category: "Corporate Event",
    location: "Warsaw, Poland",
    image: "/images/portfolio-2.jpg",
    span: "lg:col-span-5",
    aspect: "aspect-[4/3]",
  },
  {
    id: "private-milestone",
    title: "A Sixtieth Birthday, Reimagined",
    category: "Private Event",
    location: "Kraków, Poland",
    image: "/images/portfolio-3.jpg",
    span: "lg:col-span-4",
    aspect: "aspect-square",
  },
  {
    id: "tuscany-estate",
    title: "Vows at a Tuscan Estate",
    category: "Destination Wedding",
    location: "Val d'Orcia, Italy",
    image: "/images/portfolio-4.jpg",
    span: "lg:col-span-8",
    aspect: "aspect-[16/10]",
  },
  {
    id: "product-reveal",
    title: "A Product Reveal for 400 Guests",
    category: "Corporate Event",
    location: "Warsaw, Poland",
    image: "/images/portfolio-5.jpg",
    span: "lg:col-span-5",
    aspect: "aspect-[4/3]",
  },
  {
    id: "aegean-celebration",
    title: "An Anniversary on the Aegean",
    category: "Destination Event",
    location: "Santorini, Greece",
    image: "/images/portfolio-6.jpg",
    span: "lg:col-span-7",
    aspect: "aspect-[4/5]",
  },
];

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Discovery",
    description: "We start with a conversation — your story, your guests, your vision for the day.",
  },
  {
    index: "02",
    title: "Planning",
    description: "Budget, venue, and timeline are set before a single vendor is booked.",
  },
  {
    index: "03",
    title: "Design",
    description: "Mood boards become floor plans. Every material and bloom is chosen by hand.",
  },
  {
    index: "04",
    title: "Coordination",
    description: "Vendors, logistics, and rehearsals — quietly managed so you don't have to.",
  },
  {
    index: "05",
    title: "Celebration",
    description: "On the day, we disappear into the background. You simply celebrate.",
  },
];

export const reviews: Review[] = [
  {
    quote:
      "Kinga didn't just plan our wedding — she understood exactly who we were and built the day around it.",
    author: "Eleanor & James",
    context: "Wedding, Tuscany",
  },
  {
    quote:
      "Every single detail, down to the place cards, felt considered. Our guests are still talking about it.",
    author: "Sophie R.",
    context: "Private Gala, Warsaw",
  },
  {
    quote: "We handed her a vague idea and a date. She gave us the best day of our lives.",
    author: "Marta & Piotr",
    context: "Wedding, Warsaw",
  },
  {
    quote: "Professional, calm, and completely unflappable — even when the weather wasn't.",
    author: "Alicja K.",
    context: "Corporate Gala",
  },
];
