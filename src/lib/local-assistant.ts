// API key ছাড়া chatbot-এর মাথা। প্রশ্নের শব্দ মিলিয়ে website-এর তথ্য থেকে উত্তর দেয়।
// নতুন ধরনের প্রশ্ন শেখাতে: নিচের topic-গুলোর words-এ শব্দ যোগ করো।
import { focus, services, steps, values } from "./content";
import { profile, projects, skillGroups } from "./profile";
import { categories } from "./projects";
import { allSocials, contactEmail, whatsappHref } from "./social";

type Lang = "bn" | "en";

const clean = (text: string) => text.normalize("NFC").toLowerCase();

/** English words must match whole words; Bangla words may carry endings (স্কিলগুলো). */
function has(question: string, words: string[]) {
  return words.some((raw) => {
    const word = clean(raw);
    if (/[\u0980-\u09ff]/.test(word)) return question.includes(word);
    const safe = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z])${safe}($|[^a-z])`).test(question);
  });
}

const banglish = ["ki", "koi", "kothay", "dao", "daw", "den", "diben", "tar", "amake", "ache", "kon", "koto", "paro", "pare", "jane", "porashona", "porashuna", "kore", "sob", "shob", "ke"];

const socialWords: Record<string, string[]> = {
  Facebook: ["facebook", "fb", "ফেসবুক"],
  Instagram: ["instagram", "insta", "ig", "ইনস্টা", "ইন্সটা"],
  TikTok: ["tiktok", "tik tok", "টিকটক", "টিকটিক"],
  GitHub: ["github", "git hub", "গিটহাব", "গিট হাব"],
  LinkedIn: ["linkedin", "linked in", "linkdin", "লিংকডইন", "লিঙ্কডইন", "লিংকদিন"],
  YouTube: ["youtube", "ইউটিউব"],
  WhatsApp: ["whatsapp", "whats app", "হোয়াটসঅ্যাপ", "হোয়াটসএপ", "হোয়াটস"],
};

// মুখে বাংলায় বললে skill-এর নাম বাংলা অক্ষরে আসে, তাই সেগুলোও চিনতে হয়।
const spokenSkills: Record<string, string[]> = {
  HTML: ["এইচটিএমএল"], CSS: ["সিএসএস"], JavaScript: ["জাভাস্ক্রিপ্ট", "জাভা স্ক্রিপ্ট"], Python: ["পাইথন"], Java: ["জাভা"],
  ChatGPT: ["চ্যাটজিপিটি"], Claude: ["ক্লড"], Gemini: ["জেমিনাই", "জেমিনি"], Figma: ["ফিগমা"],
  "Adobe Photoshop": ["ফটোশপ"], "Adobe Illustrator": ["ইলাস্ট্রেটর"], Linux: ["লিনাক্স"],
  "Microsoft Excel": ["এক্সেল"], "Microsoft Word": ["ওয়ার্ড"], "Microsoft PowerPoint": ["পাওয়ার পয়েন্ট", "পাওয়ারপয়েন্ট"],
};

const phoneWords = ["phone", "mobile", "number", "call", "ফোন", "নম্বর", "নাম্বার", "মোবাইল"];
const emailWords = ["email", "e-mail", "gmail", "mail", "ইমেইল", "ইমেল", "মেইল", "জিমেইল"];

export function localAnswer(input: string): string {
  const q = clean(input);
  const lang: Lang = /[\u0980-\u09ff]/.test(q) || has(q, banglish) ? "bn" : "en";
  const say = (bn: string, en: string) => (lang === "bn" ? bn : en);
  const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

  const email = `Email: [${contactEmail}](mailto:${contactEmail})`;
  const phone = `${say("ফোন", "Phone")}: ${profile.phone}`;
  const socialLine = (label: string) => {
    const link = allSocials.find((item) => item.label === label);
    if (!link?.href) return say(`${profile.firstNameBn}র ${label} link এখনো যোগ করা হয়নি।`, `${profile.firstName}'s ${label} link has not been added yet.`);
    const number = label === "WhatsApp" ? ` (${profile.phone})` : "";
    return `${label}: [${link.href}](${link.href})${number}`;
  };
  const allContacts = () =>
    list([email, phone, ...allSocials.filter((item) => item.href).map((item) => socialLine(item.label))]);

  // 1. A named contact or social profile: give only what was asked for.
  const asked = Object.entries(socialWords)
    .filter(([, words]) => has(q, words))
    .map(([label]) => socialLine(label));
  if (has(q, emailWords)) asked.push(email);
  if (has(q, phoneWords) && !has(q, socialWords["WhatsApp"] ?? [])) asked.push(phone);
  if (asked.length) return asked.join("\n\n");

  if (has(q, ["twitter", "telegram", "snapchat", "টুইটার", "টেলিগ্রাম"]))
    return say("ওই account-এর কোনো link এখানে দেওয়া নেই।", "No link for that account is listed here.") + "\n\n" + allContacts();

  if (has(q, ["contact", "social", "link", "links", "reach", "id", "যোগাযোগ", "লিংক", "লিঙ্ক", "সোশ্যাল", "আইডি"]))
    return allContacts();

  if (has(q, ["project", "projects", "প্রজেক্ট"])) {
    if (projects.length)
      return list(projects.map((p) => `**${p.title}**: ${p.description}${p.link ? ` [link](${p.link})` : ""}`));
    return (
      say("এখনো কোনো শেষ করা project publish করা হয়নি। Projects page-এর এই বিষয়গুলো practice-এর পরিকল্পনা:", "No finished projects are published yet. The Projects page lists practice ideas in:") +
      "\n\n" + list(categories.map((c) => c.name))
    );
  }

  if (has(q, ["service", "services", "hire", "help me", "offer", "সার্ভিস", "সেবা", "সাহায্য", "কাজ করে দ", "kaj kore"]))
    return list(services.map((s) => `**${s.title}**: ${s.text}`));

  if (has(q, ["price", "cost", "rate", "charge", "fee", "taka", "দাম", "টাকা", "খরচ"]))
    return say("দামের কথা website-এ লেখা নেই। সরাসরি জিজ্ঞেস করো:", "No price is listed. Please ask him directly:") + "\n\n" + email;

  if (has(q, ["how it works", "process", "steps", "কীভাবে কাজ", "কিভাবে কাজ"]))
    return list(steps.map((s) => `**${s.title}**: ${s.text}`));

  if (has(q, ["how does he work", "values", "like to work", "কাজের ধরন"]))
    return list(values.map((v) => `**${v.title}**: ${v.text}`));

  // 2. One particular skill ("does he know Python?").
  const known = skillGroups.flatMap((g) => g.items).filter((item) => {
    const spoken = spokenSkills[item] ?? [];
    // "জাভাস্ক্রিপ্ট" also contains "জাভা", so take it out before looking for Java.
    const text = item === "Java" ? q.replace(/জাভা ?স্ক্রিপ্ট/g, "") : q;
    return has(text, [item, item.replace(/^(Microsoft|Adobe) /, ""), ...spoken]);
  });
  if (known.length)
    return say(`হ্যাঁ, ${profile.firstNameBn}র skill তালিকায় আছে: ${known.join(", ")}।`, `Yes, ${profile.firstName} lists this among his skills: ${known.join(", ")}.`);

  if (has(q, ["skill", "skills", "know", "can he do", "tools", "jane", "pare", "paro", "স্কিল", "দক্ষতা", "জানে", "পারে", "পারো"]))
    return list(skillGroups.map((g) => `**${g.title}**: ${g.items.join(", ")}`));

  if (has(q, ["study", "studies", "studying", "education", "semester", "institute", "college", "school", "polytechnic", "subject", "department", "porashona", "porashuna", "pore", "পড়া", "পড়ে", "সেমিস্টার", "প্রতিষ্ঠান", "কলেজ", "পলিটেকনিক", "বিভাগ", "ডিপার্টমেন্ট"]))
    return say(
      `${profile.firstNameBn} ${profile.institute}-এ ${profile.field} পড়ছে, এখন ${profile.semester} semester-এ।`,
      `${profile.firstName} studies ${profile.field} at ${profile.institute} and is in the ${profile.semester} semester.`,
    );

  if (has(q, ["looking for", "goal", "internship", "learning", "লক্ষ্য", "শিখছে", "খুঁজছে", "ইন্টার্ন"]))
    return list(focus.map((f) => `**${f.title}**: ${f.text}`));

  if (has(q, ["name", "নাম", "nam"])) return say(`তার নাম ${profile.name}।`, `His name is ${profile.name}.`);

  if (has(q, ["who", "about", profile.firstName, "introduce", profile.firstNameBn, "পরিচয়", "সম্পর্কে", "কে"]))
    return say(
      `${profile.name} ${profile.institute}-এর ${profile.field}-এর ${profile.semester} semester-এর ছাত্র। সে website বানানো, programming আর AI automation শিখছে।`,
      `${profile.name} is a ${profile.semester} semester ${profile.field} student at ${profile.institute}. He is learning web development, programming and AI automation.`,
    );

  if (has(q, ["hi", "hello", "hey", "salam", "assalamu", "হাই", "হ্যালো", "সালাম", "আসসালামু"]))
    return say(`হ্যালো! ${profile.firstNameBn}র পড়াশোনা, skill, project বা যোগাযোগ নিয়ে জিজ্ঞেস করো।`, `Hello! Ask me about ${profile.firstName}'s studies, skills, projects or contacts.`);

  if (has(q, ["thanks", "thank you", "dhonnobad", "ধন্যবাদ"])) return say("স্বাগতম!", "You're welcome!");

  return (
    say(`এটার উত্তর আমার জানা নেই। পড়াশোনা, skill, project, service বা link নিয়ে জিজ্ঞেস করতে পারো, অথবা ${profile.firstNameBn}কে সরাসরি লেখো:`, "I don't know that one. Ask about his studies, skills, projects, services or links, or write to him:") +
    "\n\n" + email
  );
}
