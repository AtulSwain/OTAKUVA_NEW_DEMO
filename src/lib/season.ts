export const SEASONS = ['Winter', 'Spring', 'Summer', 'Fall'] as const;
export type AnimeSeason = (typeof SEASONS)[number];

/** The catalog's single calendar rule: Jan–Mar Winter, Apr–Jun Spring, etc. */
export function currentAnimeSeason(now = new Date()): { season: AnimeSeason; year: number } {
  const index = Math.floor(now.getMonth() / 3);
  return { season: SEASONS[index], year: now.getFullYear() };
}

export function formatCurrentSeason(now = new Date()): string {
  const current = currentAnimeSeason(now);
  return `${current.season} ${current.year}`;
}
