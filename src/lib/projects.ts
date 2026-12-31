export type Category = "web" | "python" | "java" | "ai" | "design" | "office" | "shell" | "security";
export type Project = { category: Category; title: string; description: string; link?: string };

// তোমার আসল project এখানে যোগ করো। যে category-তে আসল project থাকবে, সেখানকার sample লুকিয়ে যাবে।
export const myProjects: Project[] = [
  // { category: "python", title: "Calculator", description: "A small calculator.", link: "https://github.com/..." },
  { category: "python", title: "Expense Tracker", description: "A command-line app to record daily spending, see a category-wise report and save the data in a CSV file.", link: "https://github.com/rafibhuiyan4046-art/expense-tracker" },
  { category: "java", title: "Mess Manager", description: "A console app that splits meal costs among people who share meals.", link: "https://github.com/rafibhuiyan4046-art/mess-manager" },
];

export const categories: { id: Category; name: string; samples: [string, string][] }[] = [
  { id: "web", name: "Web projects (HTML, CSS, JavaScript)", samples: [["Portfolio page", "A responsive one-page profile."], ["To-do list", "Add, tick and save daily tasks."], ["Weather card", "Shows the weather for a city."]] },
  { id: "python", name: "Python", samples: [["File organiser", "Sorts a messy folder by file type."], ["Result calculator", "Turns marks into grades and GPA."]] },
  { id: "java", name: "Java", samples: [["Library manager", "Track books lent and returned."], ["Bank account app", "Practises classes with deposits and withdrawals."]] },
  { id: "ai", name: "AI and automation", samples: [["Email auto-sorter", "An n8n flow that labels new mail."], ["FAQ chatbot", "Answers common questions."]] },
  { id: "design", name: "Design (Photoshop, Illustrator, Figma)", samples: [["Event poster", "A poster for a college event."], ["Logo set", "Logo ideas for a local shop."], ["App screens", "A food ordering UI in Figma."]] },
  { id: "office", name: "Microsoft Office", samples: [["CV in Word", "A clean one-page CV."], ["Budget in Excel", "Monthly costs with charts."], ["Class slides", "A PowerPoint presentation."]] },
  { id: "shell", name: "Shell scripting", samples: [["Backup script", "Copies important folders with the date."]] },
  { id: "security", name: "Cybersecurity (learning)", samples: [["Password checker", "Explains why a password is weak."]] },
];
