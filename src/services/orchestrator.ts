import type { AnalysisRequest } from "../domain/types.js";
import { analyzeWithLocalLlm } from "./llm.js";
import { inspectAppWithPlaywrightMcp } from "./playwright-mcp.js";

export async function runAnalysis(input: AnalysisRequest) {
  const appSignals = await inspectAppWithPlaywrightMcp(input.targetUrl);
  const plan = await analyzeWithLocalLlm({
    request: input,
    task: "produce_test_strategy",
    appSignals,
  });
  return { input, appSignals, plan };
}

export async function generateTestPlan(input: AnalysisRequest) {
  const result = await runAnalysis(input);
  return {
    ...result,
    generatedAt: new Date().toISOString(),
  };
}
