/** ফোন ও WhatsApp নম্বর। শুধু এখানে বদলালেই সব জায়গায় বদলাবে। */
export const phone = "+880 1855-351188";
export const whatsappHref = `https://wa.me/${phone.replace(/\D/g, "")}`;
export const contactEmail = "rafibhuiyan4046@gmail.com";

// সব social link এখানে। href-এর "" ফাঁকা থাকলে website-এ দেখাবে না।
// link দিলে footer, Contact page আর chatbot, তিন জায়গায় নিজে থেকেই আসবে।
export const allSocials = [
  { label: "Facebook", href: "https://www.facebook.com/rafi.bhuiyan.1188" },
  { label: "Instagram", href: "https://www.instagram.com/rafi_bhuiyan.07/" },
  { label: "TikTok", href: "" },
  { label: "GitHub", href: "https://github.com/rafibhuiyan4046-art" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rafi-bhuiyan-33b8aa454/" },
  { label: "YouTube", href: "" },
  { label: "WhatsApp", href: whatsappHref },
];

export const socialLinks = allSocials.filter((link) => link.href !== "");
