import axios from 'axios';

const LEECODE_PROFILE_URL = 'https://leetcode.com/graphql';

export const fetchLeetcodeStats = async (handle: string) => {
  try {
    if (!handle) {
      return { easy: 0, medium: 0, hard: 0, total: 0 };
    }

    const query = `query userProfile($username: String!) {\n  matchedUser(username: $username) {\n    submitStats {\n      acSubmissionNum {\n        difficulty\n        count\n      }\n    }\n  }\n}`;

    const res = await axios.post(
      LEECODE_PROFILE_URL,
      {
        query,
        variables: { username: handle },
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Referer': `https://leetcode.com/${handle}/`,
          'User-Agent': 'devtrack',
        },
      }
    );

    const acSubmission = res.data?.data?.matchedUser?.submitStats?.acSubmissionNum || [];
    let easy = 0;
    let medium = 0;
    let hard = 0;

    acSubmission.forEach((item: any) => {
      if (item.difficulty === 'Easy') easy = item.count;
      if (item.difficulty === 'Medium') medium = item.count;
      if (item.difficulty === 'Hard') hard = item.count;
    });

    return { easy, medium, hard, total: easy + medium + hard };
  } catch (error) {
    console.warn('LeetCode fetch failed', error?.message || error);
    return { easy: 0, medium: 0, hard: 0, total: 0 };
  }
};