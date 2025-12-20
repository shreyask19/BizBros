import { Router } from 'express';
import { createSubmission, submitProject, getStudentSubmissions } from '../controllers/submissionController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.use(authenticate);
router.post('/', authorize(['student']), createSubmission);
router.post('/:submissionId/submit', authorize(['student']), submitProject);
router.get('/me', authorize(['student']), getStudentSubmissions);

export default router;