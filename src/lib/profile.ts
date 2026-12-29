import { myProjects } from "./projects";
// EDIT THIS FILE to update the site and the chat assistant.
// Change the semester, add a skill or add a project here: the pages and the
// assistant both read from this one place.

import { contactEmail, phone, socialLinks, whatsappHref } from "./social";

export const profile = {
  name: "Rafi Bhuiyan",
  firstName: "Rafi",
  /** website-এর ঠিকানা, শেষে / ছাড়া। Google-এর sitemap ও তথ্যে লাগে। */
  siteUrl: "https://rafibhuiyan4046-art.github.io",
  firstNameBn: "রাফি",
  field: "Computer Science & Technology",
  institute: "Alhaj Ayesha Khatun Polytechnic Institute",
  /** Change this when a new semester starts, for example "5th". */
  semester: "4th",
  phone,
  lookingFor: "First real projects, internships and people to learn from and build with.",
} as const;

export const skillGroups: { title: string; items: string[] }[] = [
  { title: "Web technologies", items: ["HTML", "CSS"] },
  { title: "Programming", items: ["JavaScript", "Python", "Java"] },
  {
    title: "AI & automation",
    items: ["ChatGPT", "Claude", "Gemini", "n8n", "Workflow automation", "AI integration"],
  },
  {
    title: "Graphics design",
    items: ["UI/UX Design", "Adobe Photoshop", "Adobe Illustrator", "Figma"],
  },
  {
    title: "Office",
    items: [
      "Microsoft Word",
      "Microsoft Excel",
      "Microsoft PowerPoint",
      "Microsoft Access",
      "Microsoft Outlook",
      "Microsoft OneNote",
    ],
  },
  {
    title: "Computer basics",
    items: ["Computer setup", "Windows setup", "Linux", "Shell scripting"],
  },
  { title: "Interested in", items: ["Cybersecurity"] },
];

export const projects = myProjects;

/** Everything the chat assistant is allowed to say about the owner, as plain text. */
export function profileFacts(): string {
  const skills = skillGroups.map((g) => `- ${g.title}: ${g.items.join(", ")}`).join("\n");
  const links = socialLinks.map((l) => `- ${l.label}: ${l.href}`).join("\n");
  const projectLines =
    projects.length === 0
      ? "None published yet. He is a student working towards his first real projects."
      : projects
          .map((p) => `- ${p.title}: ${p.description}${p.link ? ` (${p.link})` : ""}`)
          .join("\n");
  return [
    `Name: ${profile.name}`,
    `Studies: ${profile.field} at ${profile.institute}, currently in the ${profile.semester} semester.`,
    `Looking for: ${profile.lookingFor}`,
    `Skills and tools he works with or is learning:\n${skills}`,
    `Projects:\n${projectLines}`,
    `Contact:\n- Email: ${contactEmail}\n- Phone / WhatsApp: ${profile.phone} (${whatsappHref})\n${links}\n- Contact form: the Contact page of this site (/contact)`,
  ].join("\n\n");
}
