"use client";

import { useEffect, useState } from "react";
import { GITHUB_FALLBACK, getGithubStats, type GithubStats } from "@/lib/github";

let shared: Promise<GithubStats | null> | null = null;

/**
 * One fetch per page load, shared by every component that shows GitHub numbers,
 * so About and GitHub Stats can never disagree. `ready` flips once the request
 * settles (success or failure); `live` is false when fallback values are shown.
 */
export function useGithubStats() {
  const [state, setState] = useState({ stats: GITHUB_FALLBACK, ready: false, live: false });

  useEffect(() => {
    let cancelled = false;
    shared ??= getGithubStats();
    shared.then((result) => {
      if (cancelled) return;
      setState(result ? { stats: result, ready: true, live: true } : { stats: GITHUB_FALLBACK, ready: true, live: false });
    });
    return () => { cancelled = true; };
  }, []);

  return state;
}