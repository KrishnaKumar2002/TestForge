import { z } from "zod";

export const testStepSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  priority: z.enum(["p0", "p1", "p2", "p3"]),
  type: z.enum(["ui", "api", "contract", "accessibility", "performance", "security"]),
  rationale: z.string().min(1),
  preconditions: z.array(z.string()).default([]),
  assertions: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
});

export const testPlanSchema = z.object({
  appName: z.string().min(1),
  generatedAt: z.string().datetime(),
  profile: z.enum(["smoke", "regression", "full"]),
  assumptions: z.array(z.string()).default([]),
  risks: z.array(z.string()).default([]),
  steps: z.array(testStepSchema),
});

export type TestPlan = z.infer<typeof testPlanSchema>;
