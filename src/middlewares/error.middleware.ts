import type { NextFunction, Request, Response } from 'express';
import { HttpError } from '../errors/http-error.js';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message });
    return;
  }

  // JSON mal formado en el body (lo lanza express.json())
  if (err instanceof SyntaxError) {
    res.status(400).json({ error: 'El body no es un JSON válido' });
    return;
  }

  res.status(500).json({ error: 'Error interno del servidor' });
}
