import {publicEventSchedule} from '@/lib/google-cms';
import HomeHero, {type HeroEvent} from './HomeHero';

export default async function HomeHeroServer() {
  const {preview, today} = await publicEventSchedule();
  const events: HeroEvent[] = preview.map(e => ({
    id: e.id, title: e.title, artists: e.artists || '', event_date: e.event_date,
    show_time: e.show_time || '', doors_time: e.doors_time || '',
    description: e.description || '', ticket_url: e.ticket_url || '',
    flyer_file_id: e.flyer_file_id || '', flyer_alt: e.flyer_alt || '',
  }));
  return <HomeHero key={today} events={events}/>;
}
