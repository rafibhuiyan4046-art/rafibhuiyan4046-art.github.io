// Home, Services ও About page-এর box-এর লেখা। এখানে বদলালে page আর chatbot দুটোতেই বদলাবে।
import { BookOpen, Code2, GraduationCap, LayoutTemplate, MonitorSmartphone, Sparkles, Wrench } from "lucide-react";

import { profile } from "./profile";

export const focus = [
  {
    icon: BookOpen,
    title: "Studying",
    text: `${profile.field}, currently in my ${profile.semester} semester at ${profile.institute}.`,
  },
  {
    icon: Code2,
    title: "Learning",
    text: "Programming, how websites are built, and how to put AI tools and automation to work. Cybersecurity is next on my list.",
  },
  {
    icon: Sparkles,
    title: "Looking for",
    text: "First real projects, internships and people to learn from and build with.",
  },
];

export const services = [
  {
    icon: MonitorSmartphone,
    title: "Simple websites",
    text: "A small, clean website for a person, a shop or a club, built with HTML, CSS and JavaScript.",
  },
  {
    icon: LayoutTemplate,
    title: "Page layouts",
    text: "Tidy, easy-to-read page layouts that look good on both phones and computers.",
  },
  {
    icon: Wrench,
    title: "Basic computer help",
    text: "Setting up software, organising files and solving everyday computer problems.",
  },
  {
    icon: GraduationCap,
    title: "Study support",
    text: "Helping junior students understand programming basics and computer fundamentals.",
  },
];

export const steps = [
  { title: "Tell me what you need", text: "Send a short message describing your idea or task." },
  { title: "We agree on the details", text: "I'll tell you honestly whether I can do it and how." },
  { title: "I get to work", text: "I keep you updated and share the result with you." },
];

export const values = [
  {
    title: "Learn by doing",
    text: "I understand things best when I build them, so I practise what I learn in class.",
  },
  {
    title: "Keep it simple",
    text: "Clear, tidy work is easier to use, easier to fix and easier to trust.",
  },
  {
    title: "Stay honest",
    text: "I'm at the start of my journey. I say what I know, and I ask about what I don't.",
  },
];
