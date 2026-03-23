import { env, isTest } from "./config/env";
import { logger } from "./lib/logger";
import { app } from "./app";

export const startServer = () => {
  const server = app.listen(env.port, () => {
    logger.info(`Server listening on port ${env.port}`);
  });

  return server;
};

if (!isTest) {
  startServer();
}

