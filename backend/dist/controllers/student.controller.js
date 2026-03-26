"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateHandles = exports.getMe = void 0;
const Stats_1 = __importDefault(require("../models/Stats"));
const github_service_1 = require("../services/github.service");
const leetcode_service_1 = require("../services/leetcode.service");
const xp_service_1 = require("../services/xp.service");
const getMe = async (req, res) => {
    try {
        const currentUser = req.user;
        if (!currentUser)
            return res.status(401).json({ message: 'Unauthorized' });
        const stats = await Stats_1.default.findOne({ user: currentUser._id });
        return res.json({ user: currentUser, stats });
    }
    catch (error) {
        console.error('getMe error', error);
        return res.status(500).json({ message: 'Server error' });
    }
};
exports.getMe = getMe;
const updateHandles = async (req, res) => {
    try {
        const currentUser = req.user;
        if (!currentUser)
            return res.status(401).json({ message: 'Unauthorized' });
        const { githubHandle, leetcodeHandle } = req.body;
        if (githubHandle)
            currentUser.githubHandle = githubHandle;
        if (leetcodeHandle)
            currentUser.leetcodeHandle = leetcodeHandle;
        await currentUser.save();
        const githubStats = await (0, github_service_1.fetchGithubStats)(currentUser.githubHandle || '');
        const leetcodeStats = await (0, leetcode_service_1.fetchLeetcodeStats)(currentUser.leetcodeHandle || '');
        const xp = (0, xp_service_1.calculateXp)({
            ...githubStats,
            ...leetcodeStats,
        });
        const stats = await Stats_1.default.findOneAndUpdate({ user: currentUser._id }, {
            github: githubStats,
            leetcode: leetcodeStats,
            xp,
        }, { new: true, upsert: true });
        return res.json({ user: currentUser, stats });
    }
    catch (error) {
        console.error('updateHandles error', error);
        return res.status(500).json({ message: 'Server error' });
    }
};
exports.updateHandles = updateHandles;
