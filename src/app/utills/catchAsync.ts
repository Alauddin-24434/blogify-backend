// src/middleware/asyncHandler.ts
import { Request, Response, NextFunction, RequestHandler } from "express";

// Wrap async functions to handle errors
export const asyncHandler = (
  fn: RequestHandler
): RequestHandler => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
