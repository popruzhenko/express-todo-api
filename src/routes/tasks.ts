import express from 'express';

import { Controller } from '../controller/tasks.ts';

const router = express.Router();

router.get('/', Controller.readAllTasks);
router.post('/', Controller.createTask);
router.patch('/:id/text/:text', Controller.updateTaskText);
router.patch('/:id/done/:done', Controller.updateTaskStatus);
router.delete('/:id', Controller.deleteTask);
router.delete('/', Controller.deleteAllTasks);

export default router;