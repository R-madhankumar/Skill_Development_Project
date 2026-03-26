"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = __importDefault(require("../models/User"));
const Stats_1 = __importDefault(require("../models/Stats"));
const JWT_SECRET = process.env.JWT_SECRET || 'devtrack_srm_secret_2024_changethis';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
const STAFF_SECRET_CODE = process.env.STAFF_SECRET_CODE || 'SRMSTAFF2024';
const createToken = (userId) => jsonwebtoken_1.default.sign({ id: userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
const cleanUser = (user) => ({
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
const register = async (req, res) => {
    try {
        const { name, email, password, role, regNo, dept, year, section, batch } = req.body;
        if (!name || !email || !password || !role) {
            return res.status(400).json({ message: 'Name, email, password and role are required' });
        }
        if (!['student', 'staff'].includes(role)) {
            return res.status(400).json({ message: 'Invalid role' });
        }
        const existing = await User_1.default.findOne({ email: email.toLowerCase().trim() });
        if (existing) {
            return res.status(400).json({ message: 'Email already registered' });
        }
        if (role === 'staff' && req.body.secretCode !== STAFF_SECRET_CODE) {
            return res.status(400).json({ message: 'Staff secret code is invalid' });
        }
        const hashed = await bcryptjs_1.default.hash(password, 10);
        const user = new User_1.default({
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
            await Stats_1.default.create({ user: user._id });
        }
        const token = createToken(user._id.toString());
        return res.status(201).json({ token, user: cleanUser(user) });
    }
    catch (err) {
        console.error('Register error', err);
        return res.status(500).json({ message: 'Server error' });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, password, secretCode } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }
        const user = await User_1.default.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        if (user.role === 'staff' && secretCode !== STAFF_SECRET_CODE) {
            return res.status(400).json({ message: 'Invalid secret code for staff login' });
        }
        const isMatch = await bcryptjs_1.default.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        const token = createToken(user._id.toString());
        return res.json({ token, user: cleanUser(user) });
    }
    catch (err) {
        console.error('Login error', err);
        return res.status(500).json({ message: 'Server error' });
    }
};
exports.login = login;
