import {StoreHours} from './StoreHours';
import Link from 'next/link';
import {publicCms, publicEventSchedule} from '@/lib/google-cms';
import MenuExplorer from './MenuExplorer';
import Nav from './Nav';
import EventDayRefresh from './EventDayRefresh';
type Row=Record<string,string>;
const ordered=(a:Row,b:Row)=>Number(a.sort_order||0)-Number(b.sort_order||0);
const truthy=(s?:string)=>String(s).toLowerCase()==='true';
export function Shell({children}:{children:React.ReactNode}){return <div className="board cms-site np-site"><div className="np-topline"><div className="wrap"><span>NO PROBLEMO · NEW BEDFORD, MASSACHUSETTS</span><span>EST. 2002 / STILL HERE / STILL LOUD</span></div></div><header className="wrap np-header"><Link href="/" aria-label="No Problemo homepage" className="np-brand"><img src="/logo.png" alt="No Problemo" width="170" height="100" /></Link><Nav/><Link href="/menu" className="np-header-cta">SEE THE MENU <span>↗︎</span></Link></header><main>{children}</main><footer className="np-footer"><div className="wrap np-footer-inner"><div className="np-footer-brand"><Link href="/" aria-label="No Problemo homepage"><img src="/logo.png" alt="No Problemo" width="260" height="160" /></Link><span className="micro">A DOWNTOWN ORIGINAL SINCE 2002</span><h2>GOOD FOOD.<br/>NO PROBLEMO.</h2></div><div className="np-footer-links"><div><span className="micro">FIND US</span><p>813 Purchase Street<br/>New Bedford, MA 02740</p><a href="https://www.google.com/maps/search/?api=1&query=813+Purchase+Street+New+Bedford+MA" target="_blank" rel="noopener noreferrer">GET DIRECTIONS ↗︎</a></div><div><span className="micro">CALL US</span><p><a href="tel:+15089841081">(508) 984-1081</a></p><span className="micro">HOURS</span><StoreHours compact/></div></div></div><div className="wrap np-footer-last"><span>© {new Date().getFullYear()} NO PROBLEMO</span><span>CASH ONLY · ATM INSIDE</span><span>NEW BEDFORD FOREVER</span></div></footer></div>}
export async function MenuContent({preview=false}:{preview?:boolean}){
 const [cats,items]=await Promise.all([publicCms('Menu_Categories'),publicCms('Menu_Items')]);
 const categories=cats.filter(x=>truthy(x.active)).sort(ordered);
 const menuCategories=categories.map(c=>({id:c.id,name:c.name,description:c.description||'',items:items.filter(i=>i.category_id===c.id&&truthy(i.active)).sort(ordered)})).filter(c=>c.items.length>0);
 return <MenuExplorer categories={menuCategories} preview={preview}/>;
}

const month = new Intl.DateTimeFormat('en-US', {month: 'short', timeZone: 'UTC'});
const longDate = new Intl.DateTimeFormat('en-US', {
  weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});

function EventList({events, preview = false, past = false}: {
  events: Row[];
  preview?: boolean;
  past?: boolean;
}) {
  if (!events.length) {
    return (
      <div className="cms-events-empty np-events-empty">
        <span className="cms-sunburst" aria-hidden="true">*</span>
        <h3>MORE GOOD TIMES COMING SOON.</h3>
        <p>No shows on the calendar right now. Follow us for the next announcement.</p>
        <a className="np-underlined-link" href="https://www.instagram.com/noproblemotaqueria/" target="_blank" rel="noopener noreferrer">FOLLOW ON INSTAGRAM ↗︎</a>
      </div>
    );
  }
  // One upcoming show gets the full row instead of leaving two empty columns.
  const grid = preview && events.length > 1;
  return (
    <div className={grid ? 'np-event-list np-event-preview' : 'np-event-list np-event-full'}>
      {events.map((event, i) => {
        const date = new Date(event.event_date + 'T00:00:00Z');
        const priority = !preview && !past && i === 0;
        return (
          <article className="np-event-card" key={event.id || i}>
            <div className="np-event-art">
              {event.flyer_file_id ? (
                <img src={'/api/media/' + encodeURIComponent(event.flyer_file_id)}
                  alt={event.flyer_alt || event.title} loading={priority ? 'eager' : 'lazy'}
                  fetchPriority={priority ? 'high' : 'auto'} decoding="async"/>
              ) : (
                <div className="np-event-art-fallback">
                  <img src="/logo.png" alt="" loading="lazy"/><span>LIVE AT NO PROBLEMO</span>
                </div>
              )}
            </div>
            <div className="np-event-info">
              <div className="np-event-topline">
                <span className="micro">{past ? 'PAST SHOW' : i === 0 ? 'UP NEXT' : 'ON THE CALENDAR'}</span>
                <span className="micro">NO PROBLEMO / NEW BEDFORD</span>
              </div>
              <h3>{event.title}</h3>
              {event.artists && <p className="np-event-artists">{event.artists}</p>}
              {event.description && <p className="np-event-description">{event.description}</p>}
              <div className="np-event-bottom">
                <time className="np-event-when" dateTime={event.event_date}>
                  <span className="np-event-date" aria-hidden="true">
                    <strong>{event.event_date.slice(-2)}</strong><span>{month.format(date).toUpperCase()}</span>
                  </span>
                  <span className="np-event-date-copy">
                    {longDate.format(date)}
                    {event.show_time && <small>SHOWTIME · {event.show_time}</small>}
                  </span>
                </time>
                {!past && (event.ticket_url ? (
                  <a className="np-chalk-button np-event-ticket" href={event.ticket_url} target="_blank" rel="noopener noreferrer">GET TICKETS ↗︎</a>
                ) : <span className="np-event-no-ticket">DETAILS COMING SOON</span>)}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export async function EventsContent({preview = false}: {preview?: boolean}) {
  const schedule = await publicEventSchedule();
  return (
    <>
      <EventDayRefresh today={schedule.today}/>
      {preview ? <EventList events={schedule.preview} preview/> : (
        <div className="wrap np-events-page">
          <section id="event-list" aria-labelledby="upcoming-heading">
            <EventList events={schedule.upcoming}/>
          </section>
          {schedule.past.length > 0 && (
            <section id="past-events" aria-labelledby="past-heading">
              <div className="np-section-heading">
                <h2 id="past-heading">PAST <em>EVENTS.</em></h2>
              </div>
              <EventList events={schedule.past} past/>
            </section>
          )}
        </div>
      )}
    </>
  );
}
