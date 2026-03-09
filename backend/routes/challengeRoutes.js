import express from 'express';
import { getChallenges, submitChallenge, getSubmissions, reviewSubmission } from '../controllers/challengeController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getChallenges);
router.post('/submit', protect, submitChallenge);
router.get('/submissions', protect, getSubmissions);
router.put('/review', protect, authorize('teacher', 'admin'), reviewSubmission);

export default router;
