import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { generateTestPlan, runAnalysis } from "./services/orchestrator.js";

export const buildRoutes: FastifyPluginAsync = async (app) => {
  app.get("/healthz", async () => ({ ok: true }));

  app.get("/readyz", async () => ({ ready: true }));

  app.get("/openapi.json", async () => ({
    openapi: "3.1.0",
    info: {
      title: "Industrial Test Generation Platform",
      version: "0.1.0",
    },
    paths: {
      "/api/v1/analyze": {
        post: {
          summary: "Analyze an application and produce a structured test plan",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["targetUrl"],
                  properties: {
                    targetUrl: { type: "string" },
                    profile: { type: "string", enum: ["smoke", "regression", "full"] }
                  }
                }
              }
            }
          }
        }
      },
      "/api/v1/test-plans": {
        post: {
          summary: "Generate a test plan document",
          responses: {
            "200": {
              description: "Generated test plan",
            }
          }
        }
      }
    },
    components: {
      schemas: {
        TestPlan: {
          type: "object",
          required: ["appName", "generatedAt", "profile", "steps"],
          properties: {
            appName: { type: "string" },
            generatedAt: { type: "string", format: "date-time" },
            profile: { type: "string", enum: ["smoke", "regression", "full"] },
            assumptions: {
              type: "array",
              items: { type: "string" },
            },
            risks: {
              type: "array",
              items: { type: "string" },
            },
            steps: {
              type: "array",
              items: {
                type: "object",
                required: ["id", "title", "priority", "type", "rationale"],
                properties: {
                  id: { type: "string" },
                  title: { type: "string" },
                  priority: { type: "string", enum: ["p0", "p1", "p2", "p3"] },
                  type: { type: "string", enum: ["ui", "api", "contract", "accessibility", "performance", "security"] },
                  rationale: { type: "string" },
                  preconditions: { type: "array", items: { type: "string" } },
                  assertions: { type: "array", items: { type: "string" } },
                  tags: { type: "array", items: { type: "string" } }
                }
              }
            }
          }
        },
      },
    },
  }));

  app.get("/", async () => ({
    name: "Industrial Test Generation Platform",
    status: "running",
    docs: "/openapi.json",
  }));

  app.post("/api/v1/analyze", async (req) => {
    const schema = z.object({
      targetUrl: z.string().url(),
      profile: z.enum(["smoke", "regression", "full"]).default("regression"),
    });
    const input = schema.parse(req.body);
    return runAnalysis(input);
  });

  app.post("/api/v1/test-plans", async (req) => {
    const schema = z.object({
      targetUrl: z.string().url(),
      profile: z.enum(["smoke", "regression", "full"]).default("regression"),
    });
    const input = schema.parse(req.body);
    return generateTestPlan(input);
  });
};
