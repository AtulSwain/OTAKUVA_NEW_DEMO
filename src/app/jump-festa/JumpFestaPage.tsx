'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, CalendarDays, ChevronDown, ExternalLink, MapPin, Newspaper, Play, Ticket, X } from 'lucide-react';
import styles from './jumpFesta.module.css';

type RelatedAnime = { canonicalTitle: string; posterUrl: string | null };
type Article = {
  id: string; slug?: string; title: string; displayTitle?: string; summary?: string | null; displaySummary?: string | null;
  category?: string; displayCategory?: string; sourceName?: string; imageUrl?: string | null; sourceUrl?: string | null;
  publishedAt?: string; relatedAnime?: RelatedAnime[];
};
type Announcement = {
  day: 1 | 2 | 3; title: string; type: 'Anime' | 'Film' | 'Manga' | 'Game' | 'Event'; stage: 'Jump Super Stage' | 'Jump Studio' | 'Jump Station' | 'Online follow-up';
  update: string; details: string; keys: string[]; videoId?: string;
};

const announcements: Announcement[] = [
  { day: 1, title: 'Ultimate Exorcist Kiyoshi', type: 'Anime', stage: 'Jump Super Stage', update: 'Teaser trailer revealed Â· 2028', details: 'Madhouse will animate the series. Kakeru Hatano was announced as Kiyoshi Harai.', keys: ['ultimate exorcist kiyoshi', 'kiyoshi'], videoId: 'iyuMUGLs--g' },
  { day: 1, title: 'Kagurabachi', type: 'Anime', stage: 'Jump Super Stage', update: 'Premieres April 3, 2027', details: 'The first full trailer and key visual arrived. Junichi Suwabe joins the cast as Genichi Sojo.', keys: ['kagurabachi'], videoId: 'MF_lIdbXEMc' },
  { day: 1, title: 'Phantom Busters', type: 'Anime', stage: 'Jump Studio', update: 'TV anime set for 2027', details: 'A character trailer and visual were revealed, with Nobuhiko Okamoto, Natsuki Hanae, Koki Uchiyama and Ryota Suzuki on stage.', keys: ['phantom busters'], videoId: 'lnVZG0etgus' },
  { day: 1, title: 'Oblivion Battery', type: 'Anime', stage: 'Jump Super Stage', update: 'New key visual and cast', details: 'Four additional cast members were announced alongside the new visual.', keys: ['oblivion battery'] },
  { day: 1, title: 'Girl Meets Rock!', type: 'Anime', stage: 'Jump Studio', update: 'Premieres July 2027', details: 'The first teaser trailer was released. Aki Toyosaki voices Rin Koyama, with character visuals for Rin and Chihiro Hatono.', keys: ['girl meets rock', 'ordinary light music club'], videoId: 'P2zPUk692KQ' },
  { day: 1, title: 'The Prince of Tennis', type: 'Event', stage: 'Jump Super Stage', update: 'Joint 2027 celebration announced', details: 'The original manga, anime and musicals will come together for a joint franchise event in 2027.', keys: ['prince of tennis', 'new prince of tennis'] },
  { day: 1, title: 'World Trigger', type: 'Anime', stage: 'Jump Super Stage', update: 'Anime reboot begins October 2027', details: 'The reboot, titled World Trigger 1st Season, starts the adaptation again from the beginning. A teaser trailer was shown.', keys: ['world trigger'], videoId: 'rgiV8JmE8hQ' },
  { day: 1, title: 'Kaiju No. 8', type: 'Film', stage: 'Jump Studio', update: 'New movie visuals Â· 2027', details: 'Character visuals were revealed for the upcoming film, which is scheduled for 2027.', keys: ['kaiju no. 8', 'kaiju no 8', 'kaiju 8'] },
  { day: 1, title: 'SAKAMOTO DAYS', type: 'Anime', stage: 'Jump Super Stage', update: 'Season 2 main trailer', details: 'The new trailer features â€œMarkâ€ by WurtS as the ending theme. The season begins January 18, 2027.', keys: ['sakamoto days'], videoId: 'mBHmbRKY7LE' },
  { day: 1, title: "Nue's Exorcist", type: 'Anime', stage: 'Jump Studio', update: 'Teaser trailer and cast additions', details: 'Shu Uchida joins as Shiroha Fujino and Yohei Azakami as Kyokotsu.', keys: ["nue's exorcist", 'nue exorcist'], videoId: 'OSTkpxsqfRQ' },
  { day: 1, title: 'JUJUTSU KAISEN', type: 'Anime', stage: 'Jump Super Stage', update: 'Season 4 premieres October 2027', details: 'The Culling Game Part 2 trailer was unveiled. Ami Koshimizu voices Hana Kurusu and Miyuki Sawashiro voices Angel.', keys: ['jujutsu kaisen'], videoId: 'p8uEJBTwXoc' },
  { day: 1, title: 'My Hero Academia', type: 'Film', stage: 'Jump Super Stage', update: 'A new anime movie is in production', details: 'Kohei Horikoshi will serve as chief executive producer. An announcement trailer was shown.', keys: ['my hero academia', 'boku no hero'], videoId: 'CLBcMyp377c' },
  { day: 1, title: 'Kindergarten WARS', type: 'Event', stage: 'Jump Studio', update: 'Special fan show announced', details: 'A special program is set to stream on the Bandai Namco Filmworks YouTube channel from January 16, 2027.', keys: ['kindergarten wars'] },
  { day: 1, title: 'NARUTO: SHADOW RISING', type: 'Manga', stage: 'Jump Super Stage', update: 'New manga begins serialization in 2027', details: 'A trailer was released for Masashi Kishimotoâ€™s new manga. A Ninku collaboration and a Naruto Card Game reveal were also shown.', keys: ['naruto shadow rising', 'naruto'], videoId: 'msjHeUBGItM' },
  { day: 2, title: 'HAIKYU!!: VS The Little Giant', type: 'Film', stage: 'Jump Super Stage', update: 'In Japanese cinemas June 4, 2027', details: 'The main trailer confirmed the release date for Movie 2, covering Karasuno vs. Kamomedai.', keys: ['haikyu', 'haikyuu'], videoId: 'S3iBRgoDH9g' },
  { day: 2, title: 'HAIKYU!!: Where Monsters Go', type: 'Anime', stage: 'Jump Super Stage', update: 'Special anime set for 2027', details: 'A new trailer and two cast additions were announced for the Fukurodani vs. Mujinazaka story.', keys: ['where monsters go'] },
  { day: 2, title: 'Katekyo Hitman REBORN!', type: 'Anime', stage: 'Jump Super Stage', update: 'New anime project announced', details: 'The franchise returns with a new project after more than 16 years. Series creator Akira Amano drew a commemorative illustration.', keys: ['reborn', 'hitman reborn'], videoId: '-uqLbcCgKdo' },
  { day: 2, title: 'Chainsaw Man: Assassins Arc', type: 'Anime', stage: 'Jump Super Stage', update: 'TV anime Â· Summer 2027', details: 'The arc received a trailer and five new cast announcements: Yuma Uchida, Ryotaro Okiayu, Mamiko Noto, Yu Kobayashi and Jin Urayama.', keys: ['chainsaw man'], videoId: 'FN42T38Ok4k' },
  { day: 2, title: 'Chained Soldier', type: 'Anime', stage: 'Jump Super Stage', update: 'Season 3 in production', details: 'Yui Ishikawa was announced as the voice of Varvara Pilipenko.', keys: ['chained soldier', 'mato seihei'] },
  { day: 2, title: 'MASHLE', type: 'Anime', stage: 'Jump Super Stage', update: 'Season 3 trailer and theme songs', details: 'HANA performs the opening â€œIâ€™m not the Villainâ€; Pilaf Alien performs the ending â€œGU-PANâ€. The season premieres January 9, 2027.', keys: ['mashle'], videoId: '23IGCk5eR1w' },
  { day: 2, title: 'DAN DA DAN', type: 'Anime', stage: 'Jump Super Stage', update: 'Season 3 in July 2027 Â· movie in 2028', details: 'A new visual and cast members Yu Kobayashi and Konomi Kohara were announced for Season 3. A separate anime movie is also in production.', keys: ['dan da dan', 'dandadan'] },
  { day: 2, title: 'SPYÃ—FAMILY', type: 'Anime', stage: 'Jump Super Stage', update: 'Season 4 in October 2027', details: 'The second movie received a super teaser visual and a Winter 2027 release window. It is an original story supervised by Tatsuya Endo.', keys: ['spy x family', 'spyÃ—family'] },
  { day: 2, title: 'WITCH WATCH', type: 'Anime', stage: 'Jump Studio', update: 'Season 2 begins October 2027', details: 'A teaser trailer confirmed the October broadcast window.', keys: ['witch watch'], videoId: '7ZjS3dmaE0M' },
  { day: 2, title: 'Mr. Clice', type: 'Anime', stage: 'Jump Station', update: 'First teaser visual revealed', details: 'The previously announced anime adaptation showed its first teaser visual. More details are to come.', keys: ['mr. clice', 'mr clice'] },
  { day: 2, title: 'Demon Slayer: Kimetsu no Yaiba', type: 'Game', stage: 'Jump Super Stage', update: 'Mobile game network test in January', details: 'A closed test for Demon Slayer: Keppuu Kengeki Royale is set for January 14â€“17, 2027. The TV anime will also be rebroadcast in Japan. The stage asked fans to wait for the next movie update.', keys: ['demon slayer', 'kimetsu no yaiba'] },
  { day: 2, title: 'BLEACH', type: 'Manga', stage: 'Jump Studio', update: 'New art exhibition and manga adaptation', details: 'BLEACH EX. II runs July 17â€“August 22, 2027 in Shibuya. The novel DONâ€™T BLEACH MY FIST gets a manga adaptation in Spring 2027.', keys: ['bleach'], videoId: '7_kF8pXPDqo' },
  { day: 2, title: 'Akane-banashi', type: 'Anime', stage: 'Jump Super Stage', update: 'Season 2 trailer and songs revealed', details: 'SUPER BEAVER performs both theme songs. Natsuki Hanae joins the cast as Rokuro Kashiwaya.', keys: ['akane-banashi', 'akane banashi'], videoId: 'xTfYOaa6gck' },
  { day: 2, title: 'Dark Gathering', type: 'Anime', stage: 'Jump Studio', update: 'Season 2 premieres July 2027', details: 'The Kyoto Operation: Bellflower Regicide Arc received its first teaser trailer.', keys: ['dark gathering'], videoId: 'tbMEC689ZVI' },
  { day: 2, title: 'ONE PIECE', type: 'Film', stage: 'Jump Super Stage', update: 'ONE PIECE FILM GOD VALLEY Â· August 6, 2027', details: 'The series closed the event with the filmâ€™s first teaser and its Japan theatrical release date.', keys: ['one piece', 'god valley'], videoId: 'civowa4OAF8' },
  { day: 3, title: 'Jump Super Stage archive', type: 'Event', stage: 'Online follow-up', update: 'Official replay window Â· December 26', details: 'The official Jump Festa schedule lists the Jump Super Stage archive for Jump Channel from December 26 at 10:00 JST. This is an online catch-up item, not a third venue day.', keys: ['jump super stage'] },
  { day: 3, title: 'Jump Studio archive', type: 'Event', stage: 'Online follow-up', update: 'Official replay window Â· December 26', details: 'Jump Studio stage programs are scheduled to become available on Jump Channel from December 26 at 10:00 JST, so fans can revisit panels and announcements after the event.', keys: ['jump studio'] },
  { day: 3, title: 'Jump Station Online archive', type: 'Event', stage: 'Online follow-up', update: 'Official replay window Â· December 26', details: 'The official schedule also lists Jump Station Online archive programs from December 26 at 10:00 JST. Day 3 groups the online follow-up material; Jump Festa itself ran in person on December 19 and 20.', keys: ['jump station'] },
];

const areas = [
  { title: 'Stages', kicker: 'LIVE & ONLINE', copy: 'Jump Super Stage, Jump Studio and Jump Station Online brought series panels, trailers, cast appearances and announcements across both days.', href: 'https://www.jumpfesta.com/stage/program/' },
  { title: 'Original art & exhibits', kicker: 'GALLERY', copy: 'Jump Original Art World, Jump Road, Jump Park, Jump TOON and the JoJoâ€™s Bizarre Adventure 40th anniversary area.', href: 'https://www.jumpfesta.com/booth/' },
  { title: 'Market & food', kicker: 'SHOPPING', copy: 'JF Official Shop, Jump Festa Store, JUMP-tei, food area and exhibitor booths with character goods and collectibles.', href: 'https://www.jumpfesta.com/market/' },
  { title: 'Makers', kicker: 'INDUSTRY', copy: 'Thirty makers were listed in the exhibition zone, with another fifteen in the Jump Festa Market. Anime, games, toys and hobby brands brought products and experiences.', href: 'https://www.jumpfesta.com/maker/' },
  { title: 'Kids programs', kicker: 'FAMILY', copy: 'Jump Amusement Island, character greetings and parade, Jump Kids Money, Victory Passport activities and gifts for younger visitors.', href: 'https://www.jumpfesta.com/kids/' },
  { title: 'More to explore', kicker: 'ON SITE', copy: 'Photo spots, puzzle rally, Jump Library, premium lounge, cosplay area, free battle area and interactive experiences.', href: 'https://www.jumpfesta.com/other/' },
];

const sources = [
  { name: 'Official Jump Festa 2027', detail: 'Event guide, complete program, venue areas and visitor information', href: 'https://www.jumpfesta.com/' },
  { name: 'Anime Corner', detail: 'Day-by-day anime, manga and game announcement recap', href: 'https://animecorner.me/jump-festa-2027-all-announcements-and-highlights/' },
  { name: 'Crunchyroll News', detail: 'Event schedule, featured series and announcement coverage', href: 'https://www.crunchyroll.com/news/latest/2026/10/19/jump-festa-2027-schedule-guests' },
];

function StoryImage({ src, alt, className }: { src?: string | null; alt: string; className?: string }) {
  const [failed, setFailed] = useState(!src);
  useEffect(() => setFailed(!src), [src]);
  if (failed || !src) return null;
  return <Image src={src} alt={alt} fill unoptimized sizes="(max-width: 640px) 100vw, 33vw" className={className} onError={() => setFailed(true)} />;
}

function matchingArticle(item: Announcement, articles: Article[]) {
  const norm = (value: string) => value.toLowerCase().replace(/[^a-z0-9Ã—]+/g, ' ').trim();
  return articles.find((article) => {
    const title = norm(`${article.title} ${article.displayTitle || ''}`);
    return item.keys.some((key) => title.includes(norm(key)) || article.relatedAnime?.some((anime) => norm(anime.canonicalTitle).includes(norm(key))));
  });
}

function announcementArtwork(item: Announcement, articles: Article[], catalogPosters: Array<{ canonicalTitle: string; posterUrl: string | null }>) {
  const catalogAnime = catalogPosters.find((entry) => entry.posterUrl && item.keys.some((key) => entry.canonicalTitle.toLowerCase().includes(key)));
  if (catalogAnime?.posterUrl) return catalogAnime.posterUrl;
  if (item.videoId) return `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`;
  const article = matchingArticle(item, articles);
  const exactTitle = article && item.keys.some((key) => article.title.toLowerCase().includes(key));
  if (exactTitle && article?.imageUrl) return article.imageUrl;
  const anime = article?.relatedAnime?.find((entry) => item.keys.some((key) => entry.canonicalTitle.toLowerCase().includes(key)));
  if (anime?.posterUrl) return anime.posterUrl;
  return null;
}

function announcementSource(item: Announcement) {
  return item.videoId ? `https://www.youtube.com/watch?v=${item.videoId}` : 'https://animecorner.me/jump-festa-2027-all-announcements-and-highlights/';
}

function formatDate(value?: string) {
  if (!value) return 'Jump Festa coverage';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Jump Festa coverage' : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export function JumpFestaPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [catalogPosters, setCatalogPosters] = useState<Array<{ canonicalTitle: string; posterUrl: string | null }>>([]);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [day, setDay] = useState<'ALL' | 1 | 2 | 3>('ALL');
  const [category, setCategory] = useState<'ALL' | Announcement['type']>('ALL');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/news/search?q=Jump%20Festa&sortBy=date&limit=18', { signal: controller.signal })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('News feed unavailable')))
      .then((data) => { setArticles(Array.isArray(data.results) ? data.results : []); setTotal(Number(data.total) || 0); })
      .catch((error) => { if (error.name !== 'AbortError') setArticles([]); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/jump-festa/artwork', { signal: controller.signal })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Anime catalogue unavailable')))
      .then((data) => setCatalogPosters(Array.isArray(data.anime) ? data.anime : []))
      .catch(() => setCatalogPosters([]));
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!selectedAnnouncement && !selectedArticle) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') { setSelectedAnnouncement(null); setSelectedArticle(null); } };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = ''; };
  }, [selectedAnnouncement, selectedArticle]);

  const filteredAnnouncements = useMemo(() => announcements.filter((item) => (day === 'ALL' || item.day === day) && (category === 'ALL' || item.type === category)), [day, category]);
  const filteredArticles = useMemo(() => category === 'ALL' ? articles : articles.filter((item) => `${item.displayCategory || item.category || ''} ${item.displayTitle || item.title}`.toLowerCase().includes(category.toLowerCase())), [articles, category]);

  const loadMore = async () => {
    const nextPage = page + 1;
    setLoadingMore(true);
    try {
      const response = await fetch(`/api/news/search?q=Jump%20Festa&sortBy=date&limit=18&page=${nextPage}`);
      if (!response.ok) return;
      const data = await response.json();
      const next = Array.isArray(data.results) ? data.results as Article[] : [];
      setArticles((current) => [...current, ...next.filter((item) => !current.some((existing) => existing.id === item.id))]);
      setPage(nextPage);
      setTotal(Number(data.total) || total);
    } catch { /* The existing stories remain available if another page cannot load. */ }
    finally { setLoadingMore(false); }
  };

  return <main className={styles.page}>
    <header className={styles.topbar}><a className={styles.wordmark} href="#top" aria-label="Jump Festa 2027 home"><span className={styles.logoIcon}>JF</span><span>JUMP FESTA<small>2027 Â· EVENT ARCHIVE</small></span></a><nav className={styles.nav}><a href="#announcements">Announcements</a><a href="#program">Program</a><a href="#venue">Venue guide</a><a href="#coverage">News</a></nav><a className={styles.officialLink} href="https://www.jumpfesta.com/" target="_blank" rel="noreferrer">Official site <ExternalLink size={13} /></a></header>

    <section className={styles.hero} id="top">
      <div className={styles.heroArt}><Image src="/jump-festa-2027-key-visual.webp" alt="Jump Festa 2027 key visual featuring Jump characters" fill priority unoptimized sizes="(max-width: 760px) 100vw, 60vw" /><span /></div>
      <div className={styles.heroCopy}><p className={styles.eyebrow}><i /> MAKUHARI MESSE Â· CHIBA, JAPAN</p><h1>All of Jump,<br /><em>in one place.</em></h1><p className={styles.heroLead}>The complete Jump Festa 2027 event archive. Announcements, stage highlights, venue experiences and the stories that followed.</p><p className={styles.updatedBy}>Updated by <strong>OTAKUVA</strong></p><div className={styles.heroActions}><a href="#announcements" className={styles.primaryAction}>Explore announcements <ArrowDown size={15} /></a><a href="https://www.jumpfesta.com/stage/program/" target="_blank" rel="noreferrer" className={styles.textAction}>Full official program <ArrowUpRight size={15} /></a></div><div className={styles.heroStamp}>THE<br /><b>JUMP</b><br />UNIVERSE <span>2027</span></div></div>
      <div className={styles.eventFacts}><div><CalendarDays /><span>WHEN</span><strong>19â€”20 December 2026</strong></div><div><MapPin /><span>WHERE</span><strong>Makuhari Messe Â· Halls 1â€“9 & 11</strong></div><div><Ticket /><span>ENTRY</span><strong>Free Â· advance application</strong></div><div className={styles.eventEnded}><i /> EVENT COMPLETE</div></div>
    </section>

    <div className={styles.content}>
      <section className={styles.announcementSection} id="announcements">
        <div className={styles.sectionIntro}><div><p className={styles.sectionKicker}>THE REVEALS Â· 19â€“20 DEC</p><h2>Every major announcement</h2></div><p>Browse the eventâ€™s anime, film, manga, game and franchise updates by day. Artwork comes from the titleâ€™s official trailers or matching news coverage.</p></div>
        <div className={styles.filters}><div className={styles.dayFilters}><button className={day === 'ALL' ? styles.selected : ''} onClick={() => setDay('ALL')}>All updates <span>31</span></button><button className={day === 1 ? styles.selected : ''} onClick={() => setDay(1)}>Day 01 <span>19 DEC</span></button><button className={day === 2 ? styles.selected : ''} onClick={() => setDay(2)}>Day 02 <span>20 DEC</span></button><button className={day === 3 ? styles.selected : ''} onClick={() => setDay(3)}>Day 03 <span>ONLINE</span></button></div><div className={styles.typeFilters}>{(['ALL', 'Anime', 'Film', 'Manga', 'Game', 'Event'] as const).map((item) => <button key={item} className={category === item ? styles.typeSelected : ''} onClick={() => setCategory(item)}>{item === 'ALL' ? 'Everything' : item}</button>)}</div></div>
        <div className={styles.announcementGrid}>{filteredAnnouncements.map((item, index) => {
          const related = matchingArticle(item, articles);
          const artwork = announcementArtwork(item, articles, catalogPosters);
          return <article className={styles.announcement} key={`${item.day}-${item.title}`} style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}>
            <button type="button" onClick={() => setSelectedAnnouncement(item)} className={`${styles.announcementImage} ${artwork ? '' : styles.noArtwork}`} aria-label={`Read the Jump Festa update about ${item.title}`}>
              {artwork && <StoryImage src={artwork} alt={`${item.title} official artwork`} />}
              {!artwork && <span className={styles.titleInitial}>{item.title.slice(0, 1)}</span>}
              <span className={styles.imageOverlay} />{item.videoId && <span className={styles.play}><Play size={13} fill="currentColor" /></span>}<span className={styles.imageLabel}>{item.stage} Â· DAY {String(item.day).padStart(2, '0')}</span>
            </button>
            <button type="button" className={styles.announcementText} onClick={() => setSelectedAnnouncement(item)}><div className={styles.announcementMeta}><span>{item.type} Â· DAY {item.day}</span><span>{item.update}</span></div><h3>{item.title}</h3><p>{item.details}</p><span className={styles.readUpdate}>Read full update <ArrowUpRight size={13} /></span>{related && <span className={styles.relatedHint}>OTAKUVA also covered this story</span>}</button>
          </article>;
        })}</div>
        <p className={styles.sourceNote}>Titles without a confirmed image use a clean title card until matching artwork is available. No unrelated series art is substituted.</p>
      </section>

      <section className={styles.programSection} id="program">
        <div className={styles.sectionIntro}><div><p className={styles.sectionKicker}>HOW THE EVENT RAN</p><h2>Three stages, two days</h2></div><p>Jump Festaâ€™s official program combined in-person stage shows with an online stage, giving visitors a full schedule of Jump series and creators.</p></div>
        <div className={styles.programGrid}>{[
          { number: '01', title: 'Jump Super Stage', mode: 'MAIN STAGE', text: 'Major series panels, cast appearances, trailers and high-profile announcements.', shows: 'Kagurabachi Â· JUJUTSU KAISEN Â· Chainsaw Man Â· ONE PIECE', href: 'https://www.jumpfesta.com/stage/superstage/' },
          { number: '02', title: 'Jump Studio', mode: 'SERIES STAGE', text: 'Focused presentations for Jump titles, with cast and creator appearances.', shows: 'Phantom Busters Â· Kaiju No. 8 Â· WITCH WATCH Â· Dark Gathering', href: 'https://www.jumpfesta.com/stage/studio/' },
          { number: '03', title: 'Jump Station Online', mode: 'ONLINE STAGE', text: 'Streamed programs from Weekly Shonen Jump, Jump+, Jump SQ. and more.', shows: '20â€“30 minute programs Â· archive streams on Jump Channel', href: 'https://www.jumpfesta.com/stage/station/' },
        ].map((stage) => <a className={styles.programCard} key={stage.number} href={stage.href} target="_blank" rel="noreferrer"><span className={styles.programNo}>{stage.number}</span><span className={styles.programMode}>{stage.mode}</span><h3>{stage.title}</h3><p>{stage.text}</p><small>{stage.shows}</small><span className={styles.programLink}>Official stage details <ArrowUpRight size={14} /></span></a>)}</div>
        <a className={styles.scheduleLink} href="https://www.jumpfesta.com/stage/program/" target="_blank" rel="noreferrer"><CalendarDays size={17} /><span><strong>Full stage timetable</strong><small>See the official day-by-day program and stage listings.</small></span><ArrowUpRight size={17} /></a>
      </section>

      <section className={styles.venueSection} id="venue">
        <div className={styles.sectionIntro}><div><p className={styles.sectionKicker}>ON THE SHOW FLOOR</p><h2>Everything to explore</h2></div><p>Beyond the stages, the exhibition halls brought together original art, series experiences, shops, games and family activities.</p></div>
        <div className={styles.areaGrid}>{areas.map((area, index) => <article className={styles.areaCard} key={area.title}><span className={styles.areaNo}>0{index + 1}</span><div><span className={styles.areaKicker}>{area.kicker}</span><h3>{area.title}</h3><p>{area.copy}</p></div><a href={area.href} target="_blank" rel="noreferrer" aria-label={`Official information about ${area.title}`}><ArrowUpRight size={16} /></a></article>)}</div>
        <div className={styles.attendeeStrip}><span>VISITOR DETAILS</span><p>Admission was free through advance application. Visitors aged six and up needed a Jump Navi electronic ticket. Event hours were 9:00â€“17:00, with last entry at 16:30. The official guide includes entry, access, maps, rules and accessibility information.</p><a href="https://www.jumpfesta.com/guide/" target="_blank" rel="noreferrer">Open visitor guide <ArrowUpRight size={14} /></a></div>
      </section>

      <section className={styles.coverageSection} id="coverage">
        <div className={styles.sectionIntro}><div><p className={styles.sectionKicker}>THE NEWS DESK</p><h2>OTAKUVA updates</h2></div><div className={styles.liveCount}><span /> {loading ? 'UPDATING' : `${filteredArticles.length} STORIES IN OTAKUVA`}</div></div>
        {loading ? <div className={styles.coverageLoading}>Gathering Jump Festa coverageâ€¦</div> : filteredArticles.length ? <div className={styles.coverageGrid}>{filteredArticles.map((article) => <button type="button" className={styles.coverageCard} onClick={() => setSelectedArticle(article)} key={article.id}><div className={styles.coverageImage}>{(article.imageUrl || article.relatedAnime?.[0]?.posterUrl) && <StoryImage src={article.imageUrl || article.relatedAnime?.[0]?.posterUrl} alt={`${article.displayTitle || article.title} artwork`} />}{!article.imageUrl && <Newspaper size={21} />}</div><div className={styles.coverageText}><span>{article.sourceName || 'OTAKUVA'} Â· {formatDate(article.publishedAt)}</span><h3>{article.displayTitle || article.title}</h3><p>{article.displaySummary || article.summary || 'Jump Festa 2027 news and announcement coverage.'}</p><b>Read in Jump Festa <ArrowUpRight size={13} /></b></div></button>)}</div> : <div className={styles.coverageEmpty}><Newspaper /><p>The live news index has no additional Jump Festa stories at the moment. The complete event recap above remains available.</p></div>}
        {!loading && filteredArticles.length > 0 && articles.length < total && <button className={styles.loadMore} onClick={loadMore} disabled={loadingMore}>{loadingMore ? 'Loading storiesâ€¦' : 'Load more coverage'} <ChevronDown size={15} /></button>}
      </section>

      <section className={styles.sources}><div><span className={styles.sectionKicker}>SOURCES & FURTHER READING</span><h2>Follow the details to the source</h2></div><div className={styles.sourceGrid}>{sources.map((source) => <a href={source.href} key={source.name} target="_blank" rel="noreferrer"><span>{source.name}</span><p>{source.detail}</p><ArrowUpRight size={15} /></a>)}</div></section>
    </div>
    <footer className={styles.footer}><a href="#top">JUMP FESTA 2027</a><span>Event archive Â· Makuhari Messe, Japan Â· 19â€“20 December 2026</span><a href="https://www.jumpfesta.com/" target="_blank" rel="noreferrer">Official event website <ExternalLink size={12} /></a></footer>
    {(selectedAnnouncement || selectedArticle) && <div className={styles.readerBackdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) { setSelectedAnnouncement(null); setSelectedArticle(null); } }}><section className={styles.reader} role="dialog" aria-modal="true" aria-label={selectedAnnouncement?.title || selectedArticle?.displayTitle || selectedArticle?.title}><button type="button" className={styles.readerClose} onClick={() => { setSelectedAnnouncement(null); setSelectedArticle(null); }} aria-label="Close update"><X size={20} /></button>
      {selectedAnnouncement ? <><div className={styles.readerImage}>{announcementArtwork(selectedAnnouncement, articles, catalogPosters) && <StoryImage src={announcementArtwork(selectedAnnouncement, articles, catalogPosters)} alt={`${selectedAnnouncement.title} artwork`} />}{selectedAnnouncement.videoId && <span className={styles.play}><Play size={13} fill="currentColor" /></span>}</div><div className={styles.readerCopy}><p className={styles.sectionKicker}>DAY {selectedAnnouncement.day} Â· {selectedAnnouncement.stage}</p><h2>{selectedAnnouncement.title}</h2><strong>{selectedAnnouncement.update}</strong><p>{selectedAnnouncement.details}</p>{selectedAnnouncement.day === 3 && <p className={styles.dayNote}>Day 3 is the online follow-up archive. The in-person event took place across December 19â€“20.</p>}{matchingArticle(selectedAnnouncement, articles)?.summary && <div className={styles.articleContext}><b>OTAKUVA coverage</b><p>{matchingArticle(selectedAnnouncement, articles)?.displaySummary || matchingArticle(selectedAnnouncement, articles)?.summary}</p></div>}<a href={announcementSource(selectedAnnouncement)} target="_blank" rel="noreferrer" className={styles.readerSource}>{selectedAnnouncement.videoId ? 'Open official trailer on YouTube' : 'Open event source'} <ArrowUpRight size={15} /></a></div></> : selectedArticle && <><div className={styles.readerImage}>{(selectedArticle.imageUrl || selectedArticle.relatedAnime?.[0]?.posterUrl) && <StoryImage src={selectedArticle.imageUrl || selectedArticle.relatedAnime?.[0]?.posterUrl} alt={`${selectedArticle.displayTitle || selectedArticle.title} artwork`} />}{!selectedArticle.imageUrl && <Newspaper size={26} />}</div><div className={styles.readerCopy}><p className={styles.sectionKicker}>OTAKUVA UPDATE Â· {formatDate(selectedArticle.publishedAt)}</p><h2>{selectedArticle.displayTitle || selectedArticle.title}</h2><p>{selectedArticle.displaySummary || selectedArticle.summary || 'Jump Festa 2027 news and announcement coverage.'}</p>{selectedArticle.sourceUrl && <a href={selectedArticle.sourceUrl} target="_blank" rel="noreferrer" className={styles.readerSource}>View original source <ArrowUpRight size={15} /></a>}</div></>}
    </section></div>}
  </main>;
}

