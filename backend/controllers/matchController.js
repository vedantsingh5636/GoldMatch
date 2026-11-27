import Match from '../models/Match.js';
import Message from '../models/Message.js';
import { getDemoUserId } from '../config/demoUser.js';

// GET /api/matches - Fetch mutual matches for current user
export const getMatches = async (req, res, next) => {
  try {
    const currentUserId = getDemoUserId(req);
    const matches = await Match.find({ users: currentUserId })
      .populate('users', 'name age gender interestedIn profileImage bio location interests')
      .sort({ createdAt: -1 });

    // Attach the latest message preview for each match
    const enrichedMatches = await Promise.all(
      matches.map(async (match) => {
        const lastMessage = await Message.findOne({ matchId: match._id })
          .sort({ createdAt: -1 })
          .select('text sender createdAt');

        const otherUser = match.users.find((u) => u._id.toString() !== currentUserId.toString());

        return {
          _id: match._id,
          users: match.users,
          otherUser: otherUser || null,
          lastMessage: lastMessage || null,
          createdAt: match.createdAt
        };
      })
    );

    res.status(200).json(enrichedMatches);
  } catch (error) {
    next(error);
  }
};
