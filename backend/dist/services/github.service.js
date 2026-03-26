"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchGithubStats = void 0;
const axios_1 = __importDefault(require("axios"));
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const fetchGithubStats = async (username) => {
    try {
        if (!username) {
            return { totalRepos: 0, totalStars: 0, activeDays: 0 };
        }
        const headers = { 'User-Agent': 'devtrack' };
        if (GITHUB_TOKEN) {
            headers.Authorization = `token ${GITHUB_TOKEN}`;
        }
        const reposRes = await axios_1.default.get(`https://api.github.com/users/${username}/repos?per_page=100`, { headers });
        const repos = Array.isArray(reposRes.data) ? reposRes.data : [];
        const totalStars = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
        // activity: count days of contributions is not easy from API w/out separate plan; approximate from push date
        const dates = new Set();
        repos.forEach((repo) => {
            if (repo.pushed_at) {
                dates.add(new Date(repo.pushed_at).toDateString());
            }
        });
        return {
            totalRepos: repos.length,
            totalStars,
            activeDays: dates.size,
        };
    }
    catch (error) {
        console.warn('GitHub fetch failed', error?.message || error);
        return { totalRepos: 0, totalStars: 0, activeDays: 0 };
    }
};
exports.fetchGithubStats = fetchGithubStats;
