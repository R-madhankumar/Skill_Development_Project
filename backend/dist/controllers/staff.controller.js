"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportStudents = exports.getStudents = void 0;
const json2csv_1 = require("json2csv");
const Stats_1 = __importDefault(require("../models/Stats"));
const User_1 = __importDefault(require("../models/User"));
const getStudents = async (req, res) => {
    try {
        const currentUser = req.user;
        if (!currentUser || currentUser.role !== 'staff') {
            return res.status(403).json({ message: 'Forbidden' });
        }
        const students = await User_1.default.find({ role: 'student' }).select('-password');
        const stats = await Stats_1.default.find({}).lean();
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
    }
    catch (error) {
        console.error('getStudents error', error);
        res.status(500).json({ message: 'Server error' });
    }
};
exports.getStudents = getStudents;
const exportStudents = async (req, res) => {
    try {
        const currentUser = req.user;
        if (!currentUser || currentUser.role !== 'staff') {
            return res.status(403).json({ message: 'Forbidden' });
        }
        const students = await User_1.default.find({ role: 'student' }).select('-password').lean();
        const stats = await Stats_1.default.find({}).lean();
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
        const parser = new json2csv_1.Parser();
        const csv = parser.parse(payload);
        res.header('Content-Type', 'text/csv');
        res.attachment('students_report.csv');
        return res.send(csv);
    }
    catch (error) {
        console.error('exportStudents error', error);
        res.status(500).json({ message: 'Server error' });
    }
};
exports.exportStudents = exportStudents;
