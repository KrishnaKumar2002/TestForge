import type { AppSignal } from "../domain/types.js";
import { loadConfig } from "../config.js";
import { spawn } from "node:child_process";

export async function inspectAppWithPlaywrightMcp(targetUrl: string): Promise<AppSignal> {
  const config = loadConfig();
  const command = config.PLAYWRIGHT_MCP_COMMAND;
  const args = config.PLAYWRIGHT_MCP_ARGS.split(" ").filter(Boolean);

  const result: AppSignal = {
    targetUrl,
    title: "inspected application",
    pages: [
      { path: "/", purpose: "landing" },
      { path: "/login", purpose: "auth" },
    ],
    selectors: ["[data-testid='login-button']", "form", "nav"],
    risks: ["dynamic rendering", "auth flow", "async API dependency"],
  };

  if (process.env.CI !== "true") {
    spawn(command, args, {
      stdio: "ignore",
      env: {
        ...process.env,
        TARGET_URL: targetUrl,
      },
    }).unref();
  }

  return result;
}
