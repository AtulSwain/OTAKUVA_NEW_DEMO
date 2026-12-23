import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { classifyAnimeStatus } from '../../../lib/anime/animeStatus';
import { refreshUpcomingAnimeCatalog } from '../../../lib/catalog/upcomingAnimeRefresh';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await refreshUpcomingAnimeCatalog();
    const statuses = (await prisma.anime.findMany({ distinct: ['status'], select: { status: true } }))
      .map((row) => row.status)
      .filter((status) => classifyAnimeStatus(status) === 'upcoming');
    const rows = statuses.length
      ? await prisma.anime.findMany({
          where: { status: { in: statuses }, isAdult: false },
          orderBy: [{ startDate: { sort: 'asc', nulls: 'last' } }, { members: { sort: 'desc', nulls: 'last' } }],
          take: 300,
          include: {
            animeGenres: { include: { genre: true } },
            animeStudios: { include: { studio: true } },
          },
        })
      : [];
    const now = new Date();
    const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const upcoming = rows.filter((anime) => {
      if (!anime.startDate) return true;
      if (anime.datePrecision === 'DAY') return anime.startDate >= todayUtc;
      if (anime.datePrecision === 'MONTH') {
        return anime.startDate.getUTCFullYear() > now.getUTCFullYear() ||
          (anime.startDate.getUTCFullYear() === now.getUTCFullYear() && anime.startDate.getUTCMonth() >= now.getUTCMonth());
      }
      if (anime.datePrecision === 'YEAR') return anime.startDate.getUTCFullYear() >= now.getUTCFullYear();
      return true;
    });

    const formatted = upcoming.slice(0, 100).map((a) => ({
      id: a.id,
      slug: a.slug,
      title: a.canonicalTitle,
      type: a.type,
      status: a.status,
      season: a.season,
      year: a.startDate && a.datePrecision !== 'UNKNOWN' ? a.startDate.getUTCFullYear() : a.year || a.startYear,
      seasonYear: a.seasonYear || a.year || a.startYear,
      startDate: a.startDate ? a.startDate.toISOString() : null,
      datePrecision: a.datePrecision,
      posterUrl: a.posterUrl || a.largePosterUrl || null,
      bannerUrl: a.bannerUrl,
      synopsis: a.synopsis,
      genres: a.animeGenres.map((ag) => ag.genre.name),
      studios: a.animeStudios.map((as) => as.studio.name),
    }));

    // Group logically by confirmed date, season/year, or unconfirmed
    const confirmedDate = formatted.filter((item) => item.datePrecision === 'DAY' && item.startDate);
    // A year-only 2026 listing has no confirmed slot within the few remaining
    // days of the year. Keep it visible, but under announcements instead of
    // presenting it as a confirmed seasonal/year schedule.
    const unresolvedCurrentYear = (item: (typeof formatted)[number]) =>
      item.datePrecision === 'YEAR' && item.year === now.getUTCFullYear();
    const seasonConfirmed = formatted.filter((item) =>
      item.season && item.year && item.datePrecision !== 'DAY' && !unresolvedCurrentYear(item)
    );
    const yearOnly = formatted.filter((item) => !item.season && item.year && !unresolvedCurrentYear(item));
    const TBA = formatted.filter((item) =>
      (!item.year && !item.startDate) || unresolvedCurrentYear(item)
    );

    return NextResponse.json({
      total: formatted.length,
      grouped: {
        confirmedDate,
        seasonConfirmed,
        yearOnly,
        TBA,
      },
      allUpcoming: formatted,
    });
  } catch (error: any) {
    console.error('Error fetching upcoming anime:', error);
    return NextResponse.json({ error: 'Failed to fetch upcoming anime' }, { status: 500 });
  }
}
