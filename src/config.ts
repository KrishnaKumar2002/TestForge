import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  HOST: z.string().default("0.0.0.0"),
  LOG_LEVEL: z.string().default("info"),
  LLM_PROVIDER: z.enum(["ollama", "openai-compatible"]).default("ollama"),
  LLM_BASE_URL: z.string().url().default("http://localhost:11434"),
  LLM_MODEL: z.string().default("llama3.1"),
  PLAYWRIGHT_MCP_COMMAND: z.string().default("npx"),
  PLAYWRIGHT_MCP_ARGS: z.string().default("@playwright/mcp@latest"),
  PLAYWRIGHT_MCP_TIMEOUT_MS: z.coerce.number().int().positive().default(120000),
});

export type AppConfig = z.infer<typeof envSchema>;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  return envSchema.parse(env);
}
