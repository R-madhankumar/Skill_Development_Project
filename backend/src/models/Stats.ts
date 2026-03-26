import mongoose, { Document, Schema } from 'mongoose';

export interface IStats extends Document {
  user: mongoose.Types.ObjectId;
  xp: number;
  github: {
    totalRepos: number;
    totalStars: number;
    activeDays: number;
  };
  leetcode: {
    easy: number;
    medium: number;
    hard: number;
    total: number;
  };
  updatedAt: Date;
  createdAt: Date;
}

const StatsSchema = new Schema<IStats>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    xp: { type: Number, default: 0 },
    github: {
      totalRepos: { type: Number, default: 0 },
      totalStars: { type: Number, default: 0 },
      activeDays: { type: Number, default: 0 },
    },
    leetcode: {
      easy: { type: Number, default: 0 },
      medium: { type: Number, default: 0 },
      hard: { type: Number, default: 0 },
      total: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

export default mongoose.model<IStats>('Stats', StatsSchema);