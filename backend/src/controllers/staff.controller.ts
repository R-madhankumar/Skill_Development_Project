import { Request, Response } from 'express';
import { Parser } from 'json2csv';
import Stats from '../models/Stats';
import User from '../models/User';

export const getStudents = async (req: Request, res: Response) => {
  try {
    const currentUser = req.user;
    if (!currentUser || currentUser.role !== 'staff') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const students = await User.find({ role: 'student' }).select('-password');
    const stats = await Stats.find({}).lean();

    const studentData = students.map(student => {
      const stat = stats.find(s => s.user.toString() === student._id.toString());
      return {
        id: student._id,
        name: student.name,
        email: student.email,
        regNo: student.regNo,
        dept: student.dept,
        year: student.year,
        section: student.section,
        batch: student.batch,
        githubHandle: student.githubHandle,
        leetcodeHandle: student.leetcodeHandle,
        xp: stat?.xp || 0,
        github: stat?.github || { totalRepos: 0, totalStars: 0, activeDays: 0 },
        leetcode: stat?.leetcode || { easy: 0, medium: 0, hard: 0, total: 0 },
      };
    });

    res.json(studentData);
  } catch (error) {
    console.error('getStudents error', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const exportStudents = async (req: Request, res: Response) => {
  try {
    const currentUser = req.user;
    if (!currentUser || currentUser.role !== 'staff') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const students = await User.find({ role: 'student' }).select('-password').lean();
    const stats = await Stats.find({}).lean();

    const payload = students.map(student => {
      const stat = stats.find(s => s.user.toString() === student._id.toString());
      return {
        name: student.name,
        email: student.email,
        regNo: student.regNo || '',
        dept: student.dept || '',
        year: student.year || '',
        section: student.section || '',
        batch: student.batch || '',
        githubHandle: student.githubHandle || '',
        leetcodeHandle: student.leetcodeHandle || '',
        xp: stat?.xp || 0,
        githubTotalRepos: stat?.github?.totalRepos || 0,
        githubTotalStars: stat?.github?.totalStars || 0,
        githubActiveDays: stat?.github?.activeDays || 0,
        leetcodeEasy: stat?.leetcode?.easy || 0,
        leetcodeMedium: stat?.leetcode?.medium || 0,
        leetcodeHard: stat?.leetcode?.hard || 0,
        leetcodeTotal: stat?.leetcode?.total || 0,
      };
    });

    const parser = new Parser();
    const csv = parser.parse(payload);

    res.header('Content-Type', 'text/csv');
    res.attachment('students_report.csv');
    return res.send(csv);
  } catch (error) {
    console.error('exportStudents error', error);
    res.status(500).json({ message: 'Server error' });
  }
};