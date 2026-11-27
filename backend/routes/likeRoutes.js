import express from 'express';
import { likeUser, passUser, getLikes } from '../controllers/likeController.js';

const router = express.Router();

router.get('/', getLikes);
router.post('/:userId', likeUser);
router.post('/:userId/pass', passUser);

export default router;
