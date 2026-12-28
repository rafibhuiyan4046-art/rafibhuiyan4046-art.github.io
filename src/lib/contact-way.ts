// দর্শক email লিখেছে নাকি ফোন নম্বর, সেটা চেনে।
export function contactWay(value: string): "email" | "phone" | null {
  const text = value.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return "email";
  // Bangla digits count too. Spaces, +, - and brackets are allowed.
  if (/^\+?[0-9০-৯\s()-]+$/.test(text)) {
    const digits = text.replace(/[^0-9০-৯]/g, "").length;
    if (digits >= 10 && digits <= 15) return "phone";
  }
  return null;
}
