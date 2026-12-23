import { unstable_cache } from 'next/cache';
import { defaultAnimeProvider } from '../providers';
import { syncEngine } from '../syncEngine';
import { CacheManager } from '../performance/cacheManager';

/**
 * Refresh the upcoming slice from the provider at most every 30 minutes.
 * AniList's seasonYear is a broadcast-season label. The normalized startDate
 * is the release date and takes precedence when we present a release year.
 */
const refreshUpcomingCatalog = unstable_cache(
  async () => {
    try {
      const responses: Awaited<ReturnType<typeof defaultAnimeProvider.getUpcomingAnime>>[] = [];
      for (const page of [1, 2, 3, 4]) {
        try {
          responses.push(await defaultAnimeProvider.getUpcomingAnime(page, 25));
        } catch (error) {
          console.warn(`Upcoming anime provider page ${page} failed:`, error instanceof Error ? error.message : error);
        }
      }
      const items = [...new Map(
        responses.flatMap((response) => response.items).filter((item) => !item.isAdult)
          .map((item) => [`${item.externalSource}:${item.externalId}`, item] as const)
      ).values()];
      if (items.length === 0) throw new Error('The provider returned no upcoming titles.');
      let synced = 0;

      // Keep concurrency bounded because ingestion also reconciles provider IDs,
      // titles, studios and genres. Editorial overrides remain protected by the
      // existing SyncEngine rules.
      for (let start = 0; start < items.length; start += 5) {
        const batch = items.slice(start, start + 5);
        const outcomes = await Promise.allSettled(
          batch.map((item) => syncEngine.ingestAnime(item, item.externalSource === 'mal' ? 'jikan' : 'anilist'))
        );
        synced += outcomes.filter((outcome) => outcome.status === 'fulfilled').length;
      }
      if (synced > 0) CacheManager.invalidateTag('tag:anime:catalog');

      return { ok: true, synced, updatedAt: new Date().toISOString() };
    } catch (error) {
      console.warn('Upcoming anime provider refresh failed:', error instanceof Error ? error.message : error);
      return { ok: false, synced: 0, updatedAt: new Date().toISOString() };
    }
  },
  ['upcoming-anime-provider-refresh-v1'],
  { revalidate: 1800, tags: ['upcoming-anime-catalog'] }
);

export function refreshUpcomingAnimeCatalog() {
  return refreshUpcomingCatalog();
}
