import { Request, Response } from 'express';
import Stats from '../models/Stats';
import User from '../models/User';
import { fetchGithubStats } from '../services/github.service';
import { fetchLeetcodeStats } from '../services/leetcode.service';
import { calculateXp } from '../services/xp.service';

export const getMe = async (req: Request, res: Response) => {
  try {
    const currentUser = req.user;
    if (!currentUser) return res.status(401).json({ message: 'Unauthorized' });

    const stats = await Stats.findOne({ user: currentUser._id });

    return res.json({ user: currentUser, stats });
  } catch (error) {
    console.error('getMe error', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const updateHandles = async (req: Request, res: Response) => {
  try {
    const currentUser = req.user;
    if (!currentUser) return res.status(401).json({ message: 'Unauthorized' });

    const { githubHandle, leetcodeHandle } = req.body;

    if (githubHandle) currentUser.githubHandle = githubHandle;
    if (leetcodeHandle) currentUser.leetcodeHandle = leetcodeHandle;
    await currentUser.save();

    const githubStats = await fetchGithubStats(currentUser.githubHandle || '');
    const leetcodeStats = await fetchLeetcodeStats(currentUser.leetcodeHandle || '');
    const xp = calculateXp({
      ...githubStats,
      ...leetcodeStats,
    } as any);

    const stats = await Stats.findOneAndUpdate(
      { user: currentUser._id },
      {
        github: githubStats,
        leetcode: leetcodeStats,
        xp,
      },
      { new: true, upsert: true }
    );

    return res.json({ user: currentUser, stats });
  } catch (error) {
    console.error('updateHandles error', error);
    return res.status(500).json({ message: 'Server error' });
  }
};