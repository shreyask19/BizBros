import { Router } from 'express';
import { createProject, getProjects, getProjectById } from '../controllers/projectController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.use(authenticate);
router.post('/', authorize(['teacher', 'admin']), createProject);
router.get('/', getProjects);
router.get('/:id', getProjectById);

export default router;