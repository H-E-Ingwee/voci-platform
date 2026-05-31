import { describe, expect, it } from "vitest";
import { isStaff, attendanceTier } from "@/lib/types";
import { getReadingChallengeProgress } from "@/lib/data/portal";
import { getEventTypeSummary } from "@/lib/content/events";

describe("isStaff", () => {
  it("returns true for staff roles", () => {
    expect(isStaff("founder")).toBe(true);
    expect(isStaff("admin")).toBe(true);
    expect(isStaff("cohort_coordinator")).toBe(true);
  });

  it("returns false for member role", () => {
    expect(isStaff("member")).toBe(false);
  });
});

describe("attendanceTier", () => {
  it("maps RBAC thresholds", () => {
    expect(attendanceTier(95)).toBe("exemplary");
    expect(attendanceTier(80)).toBe("satisfactory");
    expect(attendanceTier(60)).toBe("at_risk");
    expect(attendanceTier(40)).toBe("critical");
  });
});

describe("getReadingChallengeProgress", () => {
  it("caps day count at total days", () => {
    const { day, totalDays } = getReadingChallengeProgress("2020-01-01", 31);
    expect(day).toBeLessThanOrEqual(totalDays);
    expect(totalDays).toBe(31);
  });
});

describe("getEventTypeSummary", () => {
  it("derives counts from PUBLIC_EVENTS", () => {
    const summary = getEventTypeSummary();
    expect(summary.length).toBeGreaterThan(0);
    expect(summary.every((s) => s.count > 0)).toBe(true);
  });
});
