import { describe, expect, it } from "vitest";
import { generateTestPlan } from "../src/services/orchestrator.js";
import { testPlanSchema } from "../src/domain/plan.js";

describe("generateTestPlan", () => {
  it("creates a production-style response envelope", async () => {
    const result = await generateTestPlan({
      targetUrl: "https://example.com",
      profile: "regression",
    });

    expect(result.input.targetUrl).toBe("https://example.com");
    expect(result.plan.provider).toBe("ollama");
    expect(result.appSignals.pages.length).toBeGreaterThan(0);
    const parsed = testPlanSchema.safeParse((result.plan.notes as { defaultPlan: unknown }).defaultPlan);
    expect(parsed.success).toBe(true);
  });
});
