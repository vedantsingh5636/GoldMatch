import Like from '../models/Like.js';
import User from '../models/User.js';
import Match, { buildUsersKey } from '../models/Match.js';
import { getDemoUserId } from '../config/demoUser.js';

// POST /api/likes/:userId - Like a profile and check for mutual match
export const likeUser = async (req, res, next) => {
  try {
    const currentUserId = getDemoUserId(req);
    const targetUserId = req.params.userId;

    if (currentUserId === targetUserId) {
      res.status(400);
      throw new Error('You cannot like your own profile');
    }

    const targetUser = await User.findById(targetUserId);
    if (!targetUser) {
      res.status(404);
      throw new Error('Target user not found');
    }

    const like = await Like.findOneAndUpdate(
      { fromUser: currentUserId, toUser: targetUserId },
      { status: 'like', createdAt: new Date() },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    // Check if the other user has already liked the current demo user
    const reciprocalLike = await Like.findOne({
      fromUser: targetUserId,
      toUser: currentUserId,
      status: 'like'
    });

    let matched = false;
    let match = null;

    if (reciprocalLike) {
      matched = true;
      const usersKey = buildUsersKey(currentUserId, targetUserId);
      match = await Match.findOneAndUpdate(
        { usersKey },
        {
          $setOnInsert: {
            users: [currentUserId, targetUserId],
            usersKey,
            createdAt: new Date()
          }
        },
        { new: true, upsert: true }
      ).populate('users', 'name age gender profileImage bio location interests');
    }

    res.status(200).json({
      message: matched ? "It's a GoldMatch!" : 'Profile liked',
      like,
      matched,
      match
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/likes/:userId/pass - Pass a profile
export const passUser = async (req, res, next) => {
  try {
    const currentUserId = getDemoUserId(req);
    const targetUserId = req.params.userId;

    if (currentUserId === targetUserId) {
      res.status(400);
      throw new Error('You cannot pass your own profile');
    }

    const targetUser = await User.findById(targetUserId);
    if (!targetUser) {
      res.status(404);
      throw new Error('Target user not found');
    }

    const passRecord = await Like.findOneAndUpdate(
      { fromUser: currentUserId, toUser: targetUserId },
      { status: 'pass', createdAt: new Date() },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.status(200).json({
      message: 'Profile passed',
      like: passRecord
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/likes - Fetch likes for current user
export const getLikes = async (req, res, next) => {
  try {
    const currentUserId = getDemoUserId(req);
    const likes = await Like.find({ fromUser: currentUserId })
      .populate('toUser', 'name age gender profileImage location')
      .sort({ createdAt: -1 });
    res.status(200).json(likes);
  } catch (error) {
    next(error);
  }
};
