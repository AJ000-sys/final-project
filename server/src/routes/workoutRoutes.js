import { Router } from 'express';
import * as workouts from '../controllers/workoutController.js';
import { ensureAuth } from '../middleware/auth.js';

const router = Router();

router.use(ensureAuth);
router.get('/', workouts.list);
router.get('/:id', workouts.getOne);
router.post('/', workouts.create);
router.put('/:id', workouts.update);
router.delete('/:id', workouts.remove);

export default router;