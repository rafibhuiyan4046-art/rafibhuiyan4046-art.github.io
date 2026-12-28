import { describe, expect, it } from "vitest";

import { localAnswer } from "@/lib/local-assistant";

const cases: [string, string][] = [
  ["Who is Rafi?", "student"],
  ["What are his skills?", "Programming"],
  ["does he know python?", "Yes"],
  ["tar whatsapp link dao", "wa.me/8801855351188"],
  ["রাফির ফেসবুক আইডি দাও", "facebook.com"],
  ["ইমেইল দাও", "mailto:"],
  ["হোয়াটসঅ্যাপ নাম্বার দাও", "wa.me"],
  ["github", "github.com"],
  ["linkedin link", "linkedin.com"],
  ["tiktok id dao", "যোগ করা হয়নি"],
  ["instagram?", "instagram.com/rafi_bhuiyan.07"],
  ["youtube?", "not been added"],
  ["সে কি পাইথন পারে?", "Python"],
  ["সব social link দাও", "github.com"],
  ["কোন সেমিস্টারে পড়ে?", "4th"],
  ["তার স্কিল কী কী?", "Programming"],
  ["প্রজেক্ট দেখাও", "publish"],
  ["what services", "Simple websites"],
  ["তার নাম কী", "Rafi Bhuiyan"],
  ["what is the weather", "don't know"],
];

describe("local assistant", () => {
  it.each(cases)("answers %s", (question, expected) => {
    expect(localAnswer(question)).toContain(expected);
  });

  it("gives only the link that was asked for", () => {
    expect(localAnswer("facebook link")).not.toContain("github.com");
  });
});
