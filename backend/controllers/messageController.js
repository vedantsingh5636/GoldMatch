import Match from '../models/Match.js';
import Message from '../models/Message.js';
import { getDemoUserId } from '../config/demoUser.js';

const verifyMatchAccess = async (matchId, currentUserId, res) => {
  const match = await Match.findById(matchId).populate(
    'users',
    'name age gender profileImage bio location interests'
  );

  if (!match) {
    res.status(404);
    throw new Error('Match conversation not found');
  }

  const isParticipant = match.users.some(
    (user) => user._id.toString() === currentUserId.toString()
  );

  if (!isParticipant) {
    res.status(403);
    throw new Error('Only matched users can access this conversation');
  }

  return match;
};

// GET /api/messages/:matchId - Fetch conversation history
export const getMessagesByMatch = async (req, res, next) => {
  try {
    const currentUserId = getDemoUserId(req);
    const match = await verifyMatchAccess(req.params.matchId, currentUserId, res);

    const messages = await Message.find({ matchId: match._id }).sort({ createdAt: 1 });
    const otherUser = match.users.find((u) => u._id.toString() !== currentUserId.toString());

    res.status(200).json({
      matchId: match._id,
      otherUser: otherUser || null,
      messages
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/messages/:matchId - Send a message
export const sendMessage = async (req, res, next) => {
  try {
    const currentUserId = getDemoUserId(req);
    const { text } = req.body;

    if (!text || !text.trim()) {
      res.status(400);
      throw new Error('Message text cannot be empty');
    }

    const match = await verifyMatchAccess(req.params.matchId, currentUserId, res);
    const receiverUser = match.users.find((u) => u._id.toString() !== currentUserId.toString());

    if (!receiverUser) {
      res.status(400);
      throw new Error('Recipient user not found in match');
    }

    const message = await Message.create({
      matchId: match._id,
      sender: currentUserId,
      receiver: receiverUser._id,
      text: text.trim()
    });

    res.status(201).json(message);
  } catch (error) {
    next(error);
  }
};
