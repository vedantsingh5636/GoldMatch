import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Like from '../models/Like.js';
import Match, { buildUsersKey } from '../models/Match.js';
import Message from '../models/Message.js';
import { DEFAULT_DEMO_USER_ID } from '../config/demoUser.js';

dotenv.config();

const DEMO_USER_ID = new mongoose.Types.ObjectId(process.env.DEMO_USER_ID || DEFAULT_DEMO_USER_ID);

const sampleUsers = [
  {
    _id: DEMO_USER_ID,
    name: 'Alex Morgan',
    age: 27,
    gender: 'Male',
    interestedIn: 'Everyone',
    profileImage:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    bio: 'Product designer who loves specialty coffee, weekend coastal drives, and live jazz evenings.',
    location: 'San Francisco, CA',
    interests: ['Coffee', 'Photography', 'Travel', 'Jazz', 'Design']
  },
  {
    _id: new mongoose.Types.ObjectId('674000000000000000000002'),
    name: 'Elena Vance',
    age: 26,
    gender: 'Female',
    interestedIn: 'Male',
    profileImage:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
    bio: 'Architectural photographer chasing golden hour light. Always down for art galleries and good espresso.',
    location: 'New York, NY',
    interests: ['Photography', 'Art', 'Coffee', 'Architecture', 'Travel']
  },
  {
    _id: new mongoose.Types.ObjectId('674000000000000000000003'),
    name: 'Sophia Chen',
    age: 25,
    gender: 'Female',
    interestedIn: 'Everyone',
    profileImage:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    bio: 'UX researcher, amateur pastry chef, and avid reader. Looking for genuine conversations over dinner.',
    location: 'Seattle, WA',
    interests: ['Cooking', 'Reading', 'Hiking', 'Coffee', 'Design']
  },
  {
    _id: new mongoose.Types.ObjectId('674000000000000000000004'),
    name: 'Liam Carter',
    age: 29,
    gender: 'Male',
    interestedIn: 'Female',
    profileImage:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    bio: 'Software engineer by day, acoustic guitarist by night. Let us trade travel stories.',
    location: 'Austin, TX',
    interests: ['Music', 'Travel', 'Fitness', 'Cooking', 'Tech']
  },
  {
    _id: new mongoose.Types.ObjectId('674000000000000000000005'),
    name: 'Maya Patel',
    age: 28,
    gender: 'Female',
    interestedIn: 'Male',
    profileImage:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    bio: 'Startup strategist who believes in slow mornings, vinyl records, and spontaneous weekend trips.',
    location: 'Chicago, IL',
    interests: ['Music', 'Travel', 'Yoga', 'Coffee', 'Cinema']
  },
  {
    _id: new mongoose.Types.ObjectId('674000000000000000000006'),
    name: 'Julian Brooks',
    age: 30,
    gender: 'Male',
    interestedIn: 'Everyone',
    profileImage:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    bio: 'Chef and food writer exploring hidden neighborhood gems. Tell me your favorite comfort dish.',
    location: 'Los Angeles, CA',
    interests: ['Cooking', 'Cinema', 'Jazz', 'Travel', 'Photography']
  },
  {
    _id: new mongoose.Types.ObjectId('674000000000000000000007'),
    name: 'Aria Bennett',
    age: 24,
    gender: 'Non-binary',
    interestedIn: 'Everyone',
    profileImage:
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80',
    bio: 'Indie game artist and botanical illustrator. Tea enthusiast and museum wanderer.',
    location: 'Portland, OR',
    interests: ['Art', 'Design', 'Gaming', 'Reading', 'Hiking']
  },
  {
    _id: new mongoose.Types.ObjectId('674000000000000000000008'),
    name: 'Noah Sterling',
    age: 31,
    gender: 'Male',
    interestedIn: 'Female',
    profileImage:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    bio: 'Marathon runner and fintech founder. Looking for someone kind, curious, and ambitious.',
    location: 'Boston, MA',
    interests: ['Fitness', 'Tech', 'Reading', 'Travel', 'Coffee']
  },
  {
    _id: new mongoose.Types.ObjectId('674000000000000000000009'),
    name: 'Chloe Laurent',
    age: 27,
    gender: 'Female',
    interestedIn: 'Everyone',
    profileImage:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    bio: 'Curator at a contemporary gallery. Loves French cinema, rooftop sunsets, and deep talks.',
    location: 'Miami, FL',
    interests: ['Art', 'Cinema', 'Jazz', 'Photography', 'Travel']
  },
  {
    _id: new mongoose.Types.ObjectId('674000000000000000000010'),
    name: 'Zara Kim',
    age: 26,
    gender: 'Female',
    interestedIn: 'Everyone',
    profileImage:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80',
    bio: 'Sound designer and synth collector. Always looking for the best ramen spot in town.',
    location: 'San Diego, CA',
    interests: ['Music', 'Tech', 'Cooking', 'Cinema', 'Yoga']
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // 1. Upsert users without creating duplicates
    for (const userData of sampleUsers) {
      await User.findByIdAndUpdate(
        userData._id,
        { $setOnInsert: userData },
        { upsert: true, new: true }
      );
    }
    console.log(`Seeded ${sampleUsers.length} users (including Demo User).`);

    const elenaId = sampleUsers[1]._id;
    const sophiaId = sampleUsers[2]._id;
    const mayaId = sampleUsers[4]._id;
    const ariaId = sampleUsers[6]._id;
    const chloeId = sampleUsers[8]._id;

    // 2. Seed likes (both mutual and incoming likes so Discover can trigger new matches!)
    const sampleLikes = [
      // Mutual match 1: Alex <-> Elena
      { fromUser: DEMO_USER_ID, toUser: elenaId, status: 'like' },
      { fromUser: elenaId, toUser: DEMO_USER_ID, status: 'like' },
      // Mutual match 2: Alex <-> Chloe
      { fromUser: DEMO_USER_ID, toUser: chloeId, status: 'like' },
      { fromUser: chloeId, toUser: DEMO_USER_ID, status: 'like' },
      // Incoming likes waiting for Alex in Discover (liking them creates an instant match!)
      { fromUser: sophiaId, toUser: DEMO_USER_ID, status: 'like' },
      { fromUser: mayaId, toUser: DEMO_USER_ID, status: 'like' },
      { fromUser: ariaId, toUser: DEMO_USER_ID, status: 'like' }
    ];

    for (const likeData of sampleLikes) {
      await Like.findOneAndUpdate(
        { fromUser: likeData.fromUser, toUser: likeData.toUser },
        { $setOnInsert: likeData },
        { upsert: true, new: true }
      );
    }
    console.log('Seeded sample likes.');

    // 3. Seed mutual matches
    const matchPairs = [
      [DEMO_USER_ID, elenaId],
      [DEMO_USER_ID, chloeId]
    ];

    const createdMatches = [];
    for (const [u1, u2] of matchPairs) {
      const usersKey = buildUsersKey(u1, u2);
      const match = await Match.findOneAndUpdate(
        { usersKey },
        { $setOnInsert: { users: [u1, u2], usersKey, createdAt: new Date() } },
        { upsert: true, new: true }
      );
      createdMatches.push(match);
    }
    console.log(`Seeded ${createdMatches.length} mutual matches.`);

    // 4. Seed sample messages only if none exist for those matches
    const elenaMatch = createdMatches[0];
    const chloeMatch = createdMatches[1];

    const existingMessages = await Message.countDocuments({
      matchId: { $in: [elenaMatch._id, chloeMatch._id] }
    });

    if (existingMessages === 0) {
      const now = Date.now();
      await Message.insertMany([
        {
          matchId: elenaMatch._id,
          sender: elenaId,
          receiver: DEMO_USER_ID,
          text: 'Hey Alex! Loved your photography shots — what camera do you shoot with?',
          createdAt: new Date(now - 1000 * 60 * 45)
        },
        {
          matchId: elenaMatch._id,
          sender: DEMO_USER_ID,
          receiver: elenaId,
          text: 'Hi Elena! Mostly a Fujifilm X-T5. Your architectural work in NY looks incredible!',
          createdAt: new Date(now - 1000 * 60 * 30)
        },
        {
          matchId: elenaMatch._id,
          sender: elenaId,
          receiver: DEMO_USER_ID,
          text: 'Thank you! We should definitely grab an espresso and talk street photography sometime.',
          createdAt: new Date(now - 1000 * 60 * 15)
        },
        {
          matchId: chloeMatch._id,
          sender: chloeId,
          receiver: DEMO_USER_ID,
          text: 'Hi Alex! A fellow jazz and cinema fan — what is your all-time favorite film?',
          createdAt: new Date(now - 1000 * 60 * 20)
        }
      ]);
      console.log('Seeded sample messages.');
    } else {
      console.log('Sample messages already exist, skipping duplicate insert.');
    }

    console.log('GoldMatch database seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
