import type { NextFunction, Request, Response } from 'express';
import * as incidentService from '../services/incident.service.js';
import { HttpError } from '../errors/http-error.js';

function parseId(raw: string): number {
  const id = Number(raw);
  if (!/^\d+$/.test(raw) || !Number.isSafeInteger(id) || id < 1) {
    throw new HttpError('El id debe ser un entero positivo', 400);
  }
  return id;
}

export function getAll(_req: Request, res: Response, next: NextFunction): void {
  try {
    res.status(200).json({ data: incidentService.getAll() });
  } catch (error) {
    next(error);
  }
}

export function getById(req: Request, res: Response, next: NextFunction): void {
  try {
    const id = parseId(req.params.id);
    res.status(200).json({ data: incidentService.getById(id) });
  } catch (error) {
    next(error);
  }
}

export function create(req: Request, res: Response, next: NextFunction): void {
  try {
    const body: unknown = req.body;

    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
      throw new HttpError('El body debe ser un objeto JSON', 400);
    }

    const { title, priority } = body as Record<string, unknown>;

    if (typeof title !== 'string' || title.trim() === '') {
      throw new HttpError(
        'El título es obligatorio y no puede estar vacío',
        400
      );
    }
    if (priority !== 'low' && priority !== 'high') {
      throw new HttpError("La prioridad debe ser 'low' o 'high'", 400);
    }

    const created = incidentService.create({
      title: title.trim(),
      priority,
    });
    res.status(201).json({ data: created });
  } catch (error) {
    next(error);
  }
}
