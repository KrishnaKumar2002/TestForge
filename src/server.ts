import Fastify from "fastify";
import { loadConfig } from "./config.js";
import { buildRoutes } from "./routes.js";
import { createLogger } from "./support/logger.js";

const config = loadConfig();
const app = Fastify({
  logger: createLogger(),
});

await app.register(buildRoutes);

const port = config.PORT;
const host = config.HOST;

await app.listen({ port, host });
