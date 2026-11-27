import express from 'express';
import { getMessagesByMatch, sendMessage } from '../controllers/messageController.js';

const router = express.Router();

router.get('/:matchId', getMessagesByMatch);
router.post('/:matchId', sendMessage);

export default router;
