import type { Metadata } from 'next';
import { JumpFestaPage } from './JumpFestaPage';

export const metadata: Metadata = {
  title: 'Jump Festa 2027 · News & Announcements',
  description: 'Jump Festa 2027 announcements, anime news, manga reveals, trailers and event highlights from official and trusted sources.',
};

export default function Page() {
  return <JumpFestaPage />;
}
