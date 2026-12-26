export interface GithubStats {
  repos: number;
  followers: number;
  stars: number;
}

export const GITHUB_USER = "iamaanahmad";

/** Last known values, shown until (or if) the live fetch succeeds. Update when they drift. */
export const GITHUB_FALLBACK: GithubStats = { repos: 126, followers: 37, stars: 428 };

/** Single source for the numbers shown in About and GitHub Stats. Returns null if the API is unavailable. */
export async function getGithubStats(username: string = GITHUB_USER): Promise<GithubStats | null> {
  try {
    const userRes = await fetch(`https://api.github.com/users/${username}`);
    if (!userRes.ok) return null;
    const user = await userRes.json();
    const repoCount: number = user.public_repos ?? GITHUB_FALLBACK.repos;

    let stars = 0;
    const pages = Math.max(1, Math.ceil(repoCount / 100));
    for (let page = 1; page <= pages; page++) {
      const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&page=${page}`);
      if (!res.ok) return null;
      const repos = await res.json();
      if (!Array.isArray(repos)) return null;
      stars += repos.reduce((sum: number, r: { stargazers_count?: number }) => sum + (r.stargazers_count || 0), 0);
    }

    return { repos: repoCount, followers: user.followers ?? GITHUB_FALLBACK.followers, stars };
  } catch {
    return null;
  }
}