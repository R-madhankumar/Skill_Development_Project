import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: 'student' | 'staff';
  regNo?: string;
  dept?: string;
  year?: number;
  section?: string;
  batch?: string;
  githubHandle?: string;
  leetcodeHandle?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'staff'], required: true, default: 'student' },
    regNo: { type: String },
    dept: { type: String },
    year: { type: Number },
    section: { type: String },
    batch: { type: String },
    githubHandle: { type: String },
    leetcodeHandle: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', UserSchema);