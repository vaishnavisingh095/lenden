import { describe, expect, it } from "vitest";
import { parsePromiseDate } from "./customers";

describe("parsePromiseDate — Comprehensive Unit Test Suite", () => {
  it("parses 'Friday next month' correctly (fixed: return statement added)", () => {
    const result = parsePromiseDate("Friday next month");
    expect(result).toBeInstanceOf(Date);

    const now = new Date();
    const expectedMonth = (now.getMonth() + 1) % 12;

    expect(result?.getDay()).toBe(5); // Friday
    expect(result?.getMonth()).toBe(expectedMonth);
  });

  it("parses 'next month Friday' to a Friday in next calendar month", () => {
    const result = parsePromiseDate("next month Friday");
    expect(result).toBeInstanceOf(Date);

    const now = new Date();
    const expectedMonth = (now.getMonth() + 1) % 12;

    expect(result?.getDay()).toBe(5); // Friday
    expect(result?.getMonth()).toBe(expectedMonth);
  });

  it("parses other weekday + 'next month' combinations consistently", () => {
    const monday = parsePromiseDate("Monday next month");
    expect(monday).toBeInstanceOf(Date);
    expect(monday?.getDay()).toBe(1); // Monday

    const wednesday = parsePromiseDate("Wednesday next month");
    expect(wednesday).toBeInstanceOf(Date);
    expect(wednesday?.getDay()).toBe(3); // Wednesday
  });

  it("parses ISO date strings correctly (YYYY-MM-DD)", () => {
    const result = parsePromiseDate("2026-10-15");
    expect(result).toBeInstanceOf(Date);
    expect(result?.getFullYear()).toBe(2026);
    expect(result?.getMonth()).toBe(9); // October (0-indexed)
    expect(result?.getDate()).toBe(15);
  });

  it("parses 'Month Day' and 'Day Month' formats correctly", () => {
    const aug24 = parsePromiseDate("August 24");
    expect(aug24).toBeInstanceOf(Date);
    expect(aug24?.getMonth()).toBe(7); // August
    expect(aug24?.getDate()).toBe(24);

    const dayMonth = parsePromiseDate("15 Dec");
    expect(dayMonth).toBeInstanceOf(Date);
    expect(dayMonth?.getMonth()).toBe(11); // December
    expect(dayMonth?.getDate()).toBe(15);
  });

  it("parses simple weekdays (e.g. 'Monday', 'Friday')", () => {
    const monday = parsePromiseDate("Monday");
    expect(monday).toBeInstanceOf(Date);
    expect(monday?.getDay()).toBe(1);

    const friday = parsePromiseDate("Friday");
    expect(friday).toBeInstanceOf(Date);
    expect(friday?.getDay()).toBe(5);
  });

  it("parses 'next <weekday>' formats", () => {
    const nextMonday = parsePromiseDate("next Monday");
    expect(nextMonday).toBeInstanceOf(Date);
    expect(nextMonday?.getDay()).toBe(1);
  });

  it("parses Hinglish relative days ('10 din baad', '3 din baad')", () => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    const in3Days = parsePromiseDate("3 din baad");
    expect(in3Days).toBeInstanceOf(Date);

    const diffMs = in3Days!.getTime() - now.getTime();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
    expect(diffDays).toBe(3);
  });

  it("returns null for null, empty, or unparseable input", () => {
    expect(parsePromiseDate(null)).toBeNull();
    expect(parsePromiseDate(undefined)).toBeNull();
    expect(parsePromiseDate("")).toBeNull();
    expect(parsePromiseDate("   ")).toBeNull();
    expect(parsePromiseDate("not a date")).toBeNull();
  });
});
