import { describe, expect, it } from "vitest";

import { neighbourPage } from "@/lib/page-order";

describe("scrolling between pages", () => {
  it("goes Home → About → Services → Projects → Contact when scrolling down", () => {
    expect(neighbourPage("/", 1)).toBe("/about");
    expect(neighbourPage("/about", 1)).toBe("/services");
    expect(neighbourPage("/services", 1)).toBe("/projects");
  });
  it("goes back one page when scrolling up", () => {
    expect(neighbourPage("/contact", -1)).toBe("/projects");
    expect(neighbourPage("/about", -1)).toBe("/");
  });
  it("stops at the first and last page and ignores unknown pages", () => {
    expect(neighbourPage("/", -1)).toBeNull();
    expect(neighbourPage("/contact", 1)).toBeNull();
    expect(neighbourPage("/nope", 1)).toBeNull();
  });
});
