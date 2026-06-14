export type TestProfile = "smoke" | "regression" | "full";

export interface AnalysisRequest {
  targetUrl: string;
  profile: TestProfile;
}

export interface AppSignal {
  targetUrl: string;
  title: string;
  pages: Array<{
    path: string;
    purpose: string;
  }>;
  selectors: string[];
  risks: string[];
}

export interface GeneratedTestPlan {
  provider: string;
  model: string;
  task: string;
  profile: TestProfile;
  recommendation: string;
  notes: unknown;
}

export interface PlannerInput {
  request: AnalysisRequest;
  appSignals: AppSignal;
}
