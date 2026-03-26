import { IStats } from '../models/Stats';

export const calculateXp = (stats: Partial<IStats['leetcode']> & Partial<IStats['github']>) => {
  const leetcodeXp = (stats?.easy || 0) * 2 + (stats?.medium || 0) * 5 + (stats?.hard || 0) * 10;
  const githubXp = (stats?.totalRepos || 0) * 3 + (stats?.totalStars || 0) * 1 + (stats?.activeDays || 0) * 2;
  return leetcodeXp + githubXp;
};