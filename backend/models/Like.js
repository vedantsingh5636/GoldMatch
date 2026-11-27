import mongoose from 'mongoose';

const likeSchema = new mongoose.Schema(
  {
    fromUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'fromUser is required']
    },
    toUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'toUser is required']
    },
    status: {
      type: String,
      enum: ['like', 'pass'],
      required: [true, 'Status must be like or pass']
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { versionKey: false }
);

// Prevent duplicate like/pass records between the same pair of users
likeSchema.index({ fromUser: 1, toUser: 1 }, { unique: true });

const Like = mongoose.model('Like', likeSchema);

export default Like;
