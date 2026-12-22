import { expect, it, vi } from "vitest";
import { checkCitations } from "../src/core/citations.js";

const check = (text: string) => checkCitations(text, [], { agent: "Explainer", loopId: "test-loop" }, vi.fn());

it.each([
  "42. is the number of flagged payouts.",
  "See: 7) notes were found.",
  "1. Review the account.\n42. payouts were flagged.",
  "> 900) was paid.",
])("does not drop an uncited number as a list marker: %s", (text) => {
  expect(check(text)).toBe(false);
});

it.each([
  "1. Review the account.\n2. Confirm the payee.\n3. Call back.",
  "- 2. Review the payee.\n> 1) Review the account.",
  "Review: 1) Check the records; 2) Confirm the account.",
  "1. First list.\n2. Next.\n\n1. Second list.\n2. Next.",
])("still accepts a real numbered list: %s", (text) => {
  expect(check(text)).toBe(true);
});
