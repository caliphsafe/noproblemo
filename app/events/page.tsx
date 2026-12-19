import {Shell, EventsContent} from '@/components/CmsWebsite';
import {publicEventSchedule} from '@/lib/google-cms';

export const dynamic = 'force-dynamic';
export const metadata = {title: 'Events | No Problemo'};

export default async function Page() {
  const {upcoming, past} = await publicEventSchedule();
  return (
    <Shell>
      <section className="np-page-heading np-page-heading-photo np-page-heading-events wrap">
        <div className="np-page-heading-copy">
          <span className="micro">FOOD / MUSIC / PEOPLE</span>
          <h1 id="upcoming-heading">UPCOMING <em>EVENTS.</em></h1>
          <p>Live music, good food, and the people who make downtown special. See what’s coming up.</p>
          <div className="np-page-hero-actions">
            {upcoming.length > 0 && <a className="np-chalk-button" href="#event-list">SEE UPCOMING SHOWS ↓︎</a>}
            {past.length > 0 && <a className="np-underlined-link" href="#past-events">PAST EVENTS ↓︎</a>}
            <span className="np-page-hero-note">LIVE AT 813 PURCHASE STREET</span>
          </div>
        </div>
        <div className="np-page-heading-visual">
          <img src="/noprob_show.jpeg" alt="No Problemo restaurant and live music atmosphere"/>
        </div>
      </section>
      <EventsContent/>
    </Shell>
  );
}
