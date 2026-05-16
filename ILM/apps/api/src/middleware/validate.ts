import type { NextFunction, Request, Response } from 'express';
import type { ZodSchema } from 'zod';
export const validate = (schema: ZodSchema) => (req: Request, _res: Response, next: NextFunction) => {
  const parsed = schema.safeParse({ body: req.body, query: req.query, params: req.params });
  if (!parsed.success) return next(Object.assign(new Error('Validation failed'), { statusCode: 422, code: 'VALIDATION_ERROR', issues: parsed.error.flatten() }));
  Object.assign(req, parsed.data); next();
};
