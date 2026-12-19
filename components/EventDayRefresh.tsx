'use client';

import {useEffect} from 'react';
import {useRouter} from 'next/navigation';
import {newBedfordDate} from '@/lib/events';

// Also update a tab left open overnight or restored from the browser's back cache.
export default function EventDayRefresh({today}: {today: string}) {
  const router = useRouter();
  useEffect(() => {
    let refreshed = false;
    function checkDay() {
      if (!refreshed && !document.hidden && newBedfordDate() > today) {
        refreshed = true;
        router.refresh();
      }
    }
    checkDay();
    const timer = window.setInterval(checkDay, 60_000);
    document.addEventListener('visibilitychange', checkDay);
    window.addEventListener('pageshow', checkDay);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', checkDay);
      window.removeEventListener('pageshow', checkDay);
    };
  }, [router, today]);
  return null;
}
