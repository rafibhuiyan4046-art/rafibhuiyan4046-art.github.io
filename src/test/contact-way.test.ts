import { describe, expect, it } from "vitest";

import { contactWay } from "@/lib/contact-way";

describe("contactWay", () => {
  it.each(["01855-351188", "+880 1855 351188", "০১৮৫৫৩৫১১৮৮"])("reads %s as a phone", (v) => {
    expect(contactWay(v)).toBe("phone");
  });
  it("reads an email", () => expect(contactWay("a@b.com")).toBe("email"));
  it.each(["", "12345", "hello", "a@b"])("rejects %s", (v) => expect(contactWay(v)).toBeNull());
});
