import User from '../models/User.js';
import Like from '../models/Like.js';
import { getDemoUserId } from '../config/demoUser.js';

// GET /api/users - Fetch all users
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

// GET /api/users/discover - Fetch discoverable profiles
export const getDiscoverUsers = async (req, res, next) => {
  try {
    const currentUserId = getDemoUserId(req);
    const { gender, interest } = req.query;

    // Find all users the current demo user has already liked or passed
    const interactions = await Like.find({ fromUser: currentUserId }).select('toUser');
    const excludedIds = interactions.map((item) => item.toUser);
    excludedIds.push(currentUserId);

    const query = {
      _id: { $nin: excludedIds }
    };

    if (gender && gender !== 'All' && gender !== 'Everyone') {
      query.gender = gender;
    }

    if (interest && interest !== 'All' && interest.trim() !== '') {
      query.interests = { $regex: new RegExp(interest.trim(), 'i') };
    }

    const profiles = await User.find(query).sort({ createdAt: -1 });
    res.status(200).json(profiles);
  } catch (error) {
    next(error);
  }
};

// GET /api/users/:id - Fetch a particular profile
export const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error('User profile not found');
    }
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

// POST /api/users - Create a user profile
export const createUser = async (req, res, next) => {
  try {
    const { name, age, gender, interestedIn, profileImage, bio, location, interests } = req.body;
    const normalizedInterests = Array.isArray(interests)
      ? interests.map((i) => String(i).trim()).filter(Boolean)
      : typeof interests === 'string'
        ? interests.split(',').map((i) => i.trim()).filter(Boolean)
        : [];

    const user = await User.create({
      name,
      age: Number(age),
      gender,
      interestedIn: interestedIn || 'Everyone',
      profileImage,
      bio,
      location,
      interests: normalizedInterests
    });

    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};

// PUT /api/users/:id - Update a user profile
export const updateUser = async (req, res, next) => {
  try {
    const { name, age, gender, interestedIn, profileImage, bio, location, interests } = req.body;

    const updates = {};
    if (name !== undefined) updates.name = name;
    if (age !== undefined) updates.age = Number(age);
    if (gender !== undefined) updates.gender = gender;
    if (interestedIn !== undefined) updates.interestedIn = interestedIn;
    if (profileImage !== undefined) updates.profileImage = profileImage;
    if (bio !== undefined) updates.bio = bio;
    if (location !== undefined) updates.location = location;
    if (interests !== undefined) {
      updates.interests = Array.isArray(interests)
        ? interests.map((i) => String(i).trim()).filter(Boolean)
        : typeof interests === 'string'
          ? interests.split(',').map((i) => i.trim()).filter(Boolean)
          : [];
    }

    const updatedUser = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!updatedUser) {
      res.status(404);
      throw new Error('User profile not found');
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    next(error);
  }
};
