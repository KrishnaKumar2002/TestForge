import type { GeneratedTestPlan, PlannerInput } from "../domain/types.js";
import { testPlanSchema } from "../domain/plan.js";

export async function analyzeWithLocalLlm(input: PlannerInput & { task: string }): Promise<GeneratedTestPlan> {
  const defaultPlan = testPlanSchema.parse({
    appName: "target application",
    generatedAt: new Date().toISOString(),
    profile: input.request.profile,
    assumptions: [
      "Authentication and navigation are representative of the production surface.",
      "Selectors should prefer durable test ids over brittle CSS paths."
    ],
    risks: input.appSignals.risks,
    steps: [
      {
        id: "smoke-home",
        title: "Confirm landing page renders",
        priority: "p0",
        type: "ui",
        rationale: "Basic availability is the first signal of user impact.",
        preconditions: ["Application is reachable"],
        assertions: ["Landing page loads without fatal errors"],
        tags: ["smoke", "availability"],
      },
      {
        id: "reg-login",
        title: "Validate login flow resilience",
        priority: "p1",
        type: "ui",
        rationale: "Authentication often carries the highest business risk.",
        preconditions: ["A valid test user exists"],
        assertions: ["User can sign in", "Failures are surfaced clearly"],
        tags: ["auth", "regression"],
      },
      {
        id: "contract-core",
        title: "Verify critical API contract",
        priority: "p1",
        type: "contract",
        rationale: "UI changes should not mask backend contract drift.",
        preconditions: ["Contract endpoints are documented"],
        assertions: ["Response schema matches the published contract"],
        tags: ["api", "contract"],
      }
    ],
  });

  return {
    provider: process.env.LLM_PROVIDER ?? "ollama",
    model: process.env.LLM_MODEL ?? "llama3.1",
    task: input.task,
    profile: input.request.profile,
    recommendation: "Use page-object boundaries for stable UI actions, risk-based prioritization, and contract checks for API coverage.",
    notes: {
      appSignals: input.appSignals,
      defaultPlan,
    },
  };
}
