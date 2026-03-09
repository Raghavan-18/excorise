import express from 'express';
import { getLessons, getLessonById, submitQuiz } from '../controllers/lessonController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getLessons);
router.get('/:id', protect, getLessonById);
router.post('/quiz/submit', protect, submitQuiz);

export default router;
