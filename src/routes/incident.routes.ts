import { Router } from 'express';
import * as incidentController from '../controllers/incident.controller.js';

const router = Router();

router.get('/', incidentController.getAll);
router.get('/:id', incidentController.getById);

export default router;

router.post('/', incidentController.create);
