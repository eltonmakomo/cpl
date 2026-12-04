import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/enquiry";

describe("enquiry form rules", () => {
  it("accepts a quote with name, email and message", () => {
    expect(enquirySchema.safeParse({ kind: "quote", name: "Tendai", email: "t@example.com", message: "Need 10,000 snack pouches" }).success).toBe(true);
  });
  it("rejects an invalid email", () => {
    expect(enquirySchema.safeParse({ kind: "contact", name: "Tendai", email: "nope", message: "Hello there" }).success).toBe(false);
  });
});
