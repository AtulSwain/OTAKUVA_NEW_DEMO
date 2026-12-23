import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';

export const dynamic = 'force-dynamic';

const titleKeys = [
  'ultimate exorcist kiyoshi', 'kagurabachi', 'phantom busters', 'oblivion battery', 'girl meets rock',
  'prince of tennis', 'world trigger', 'kaiju no. 8', 'sakamoto days', "nue's exorcist", 'jujutsu kaisen',
  'my hero academia', 'kindergarten wars', 'naruto', 'haikyu', 'hitman reborn', 'chainsaw man',
  'chained soldier', 'mashle', 'dan da dan', 'spy x family', 'witch watch', 'mr. clice',
  'demon slayer', 'bleach', 'akane-banashi', 'dark gathering', 'one piece',
];

export async function GET() {
  try {
    const anime = await prisma.anime.findMany({
      where: {
        isAdult: false,
        status: { not: 'MERGED' },
        OR: titleKeys.map((title) => ({ canonicalTitle: { contains: title, mode: 'insensitive' as const } })),
      },
      select: { canonicalTitle: true, posterUrl: true },
      take: 100,
    });
    return NextResponse.json({ anime });
  } catch {
    return NextResponse.json({ anime: [] });
  }
}
