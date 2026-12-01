import type {
  IIncident,
  NewIncident,
} from '../interfaces/incident.interface.js';
import * as incidentRepository from '../repositories/incident.repository.js';
import { HttpError } from '../errors/http-error.js';

export function getAll(): IIncident[] {
  return incidentRepository.findAll();
}

export function getById(id: number): IIncident {
  const incident = incidentRepository.findById(id);
  if (incident === null) {
    throw new HttpError('Incidencia no encontrada', 404);
  }
  return incident;
}

export function create(data: NewIncident): IIncident {
  const title = data.title.trim();

  if (incidentRepository.findByTitle(title) !== null) {
    throw new HttpError('Ya existe una incidencia con ese título', 409);
  }

  return incidentRepository.create({ title, priority: data.priority });
}
