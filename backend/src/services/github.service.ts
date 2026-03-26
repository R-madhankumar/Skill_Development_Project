import axios from 'axios';

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

export const fetchGithubStats = async (username: string) => {
  try {
    if (!username) {
      return { totalRepos: 0, totalStars: 0, activeDays: 0 };
    }
    const headers: any = { 'User-Agent': 'devtrack' };
    if (GITHUB_TOKEN) {
      headers.Authorization = `token ${GITHUB_TOKEN}`;
    }

    const reposRes = await axios.get(`https://api.github.com/users/${username}/repos?per_page=100`, { headers });
    const repos = Array.isArray(reposRes.data) ? reposRes.data : [];
    const totalStars = repos.reduce((acc: number, r: any) => acc + (r.stargazers_count || 0), 0);

    // activity: count days of contributions is not easy from API w/out separate plan; approximate from push date
    const dates = new Set<string>();
    repos.forEach((repo: any) => {
      if (repo.pushed_at) {
        dates.add(new Date(repo.pushed_at).toDateString());
      }
    });

    return {
      totalRepos: repos.length,
      totalStars,
      activeDays: dates.size,
    };
  } catch (error) {
    console.warn('GitHub fetch failed', error?.message || error);
    return { totalRepos: 0, totalStars: 0, activeDays: 0 };
  }
};