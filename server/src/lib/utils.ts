import type { NextFunction, Request, RequestHandler, Response } from "express";

/**
 * Wraps an async Express route handler so that any thrown error or rejected
 * promise is automatically forwarded to the global error handler via `next()`.
 *
 * Without this wrapper, async controller functions that throw will cause
 * unhandled promise rejections and bypass the Express error handler.
 *
 * @example
 * router.get("/users/:id", asyncHandler(async (req, res) => {
 *   const user = await userService.getById(req.params.id);
 *   sendSuccess(res, user);
 * }));
 */
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>,
): RequestHandler => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
