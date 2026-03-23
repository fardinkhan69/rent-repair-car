import express from "express";
import helmet from "helmet";

import { authNodeHandler } from "./config/auth";
import { createCorsMiddleware } from "./config/cors";
import { attachAuthContext } from "./middlewares/auth.middleware";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware";
import { httpLogger } from "./lib/logger";
import { apiRouter } from "./routes";

export const createApp = () => {
  const app = express();

  app.disable("x-powered-by");

  // Security & observability — registered first
  app.use(helmet());
  app.use(httpLogger);

  app.use(createCorsMiddleware());
  app.use("/api/auth", (req, res, next) => {
    void authNodeHandler(req, res).catch(next);
  });
  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(attachAuthContext);

  app.use("/api", apiRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};

export const app = createApp();

