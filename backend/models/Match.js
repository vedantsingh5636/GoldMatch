import mongoose from 'mongoose';

const matchSchema = new mongoose.Schema(
  {
    users: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true
        }
      ],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length === 2,
        message: 'A match must contain exactly two users'
      }
    },
    usersKey: {
      type: String,
      required: true,
      unique: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { versionKey: false }
);

export const buildUsersKey = (idA, idB) => {
  return [idA.toString(), idB.toString()].sort().join('_');
};

const Match = mongoose.model('Match', matchSchema);

export default Match;
