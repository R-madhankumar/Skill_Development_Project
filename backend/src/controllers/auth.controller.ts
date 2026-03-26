import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import Stats from '../models/Stats';

const JWT_SECRET = process.env.JWT_SECRET || 'devtrack_srm_secret_2024_changethis';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
const STAFF_SECRET_CODE = process.env.STAFF_SECRET_CODE || 'SRMSTAFF2024';

const createToken = (userId: string) =>
  jwt.sign({ id: userId }, JWT_SECRET as jwt.Secret, { expiresIn: JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'] });

const cleanUser = (user: any) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  regNo: user.regNo,
  dept: user.dept,
  year: user.year,
  section: user.section,
  batch: user.batch,
  githubHandle: user.githubHandle,
  leetcodeHandle: user.leetcodeHandle,
});

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role, regNo, dept, year, section, batch } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: 'Name, email, password and role are required' });
    }

    if (!['student', 'staff'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    if (role === 'staff' && req.body.secretCode !== STAFF_SECRET_CODE) {
      return res.status(400).json({ message: 'Staff secret code is invalid' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({
      name,
      email: email.toLowerCase().trim(),
      password: hashed,
      role,
      regNo,
      dept,
      year,
      section,
      batch,
    });

    await user.save();

    if (role === 'student') {
      await Stats.create({ user: user._id });
    }

    const token = createToken(user._id.toString());

    return res.status(201).json({ token, user: cleanUser(user) });
  } catch (err: any) {
    console.error('Register error', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password, secretCode } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    if (user.role === 'staff' && secretCode !== STAFF_SECRET_CODE) {
      return res.status(400).json({ message: 'Invalid secret code for staff login' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = createToken(user._id.toString());
    return res.json({ token, user: cleanUser(user) });
  } catch (err: any) {
    console.error('Login error', err);
    return res.status(500).json({ message: 'Server error' });
  }
};