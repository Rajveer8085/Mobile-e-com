import type { NextFunction, Request, Response } from 'express';
import { type ZodTypeAny, ZodError } from 'zod';
import { ApiError } from '../utils/ApiError';

type Source = 'body' | 'query' | 'params';

/**
 * Validates and coerces a request part against a Zod schema, replacing it with
 * the parsed value so downstream handlers get typed, sanitized input.
 */
export const validate =
  (schema: ZodTypeAny, source: Source = 'body') =>
  (req: Request, _res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req[source]);
      // req.query/params getters can be read-only on some setups; assign defensively.
      Object.defineProperty(req, source, { value: parsed, configurable: true, writable: true });
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        return next(ApiError.badRequest('Validation failed', err.flatten().fieldErrors as Record<string, string[]>));
      }
      next(err);
    }
  };
