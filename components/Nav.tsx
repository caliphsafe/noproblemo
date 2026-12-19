'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';

const links = [
  {
    href: '/', label: 'Home',
    icon: <path d="M2.5 15 15.6 3.6 29.5 15.2 M6.3 12.4l-.5 15 7.1.3.2-9.4 6.1-.1.3 9.1 6.3-.4-.4-14.4 M21.3 8.2l.1-4.2 4.2.3-.2 7.4 M3.5 16.3 15.7 5.4"/>,
  },
  {
    href: '/menu', label: 'Menu',
    icon: <>
      <path d="M2.2 24.7c.1-6.8 5.3-13 12.4-13.5 8.6-.6 14 5.9 14.9 13.2-9.4.8-18.9 1-27.3.3Z"/>
      <path d="M4.5 17.9C.1 15 3 11.3 6.4 12.2c-1.4-3.5 2-5.7 5-3.5.6-4.2 6-4.4 7-.9 2.7-3.2 7.4-.4 6.2 3.3 3.5-1.7 6.1 2.7 3.2 5l-.9 1.7 M6.6 20.8l.6-1 M12 16.2l.9-.3 M15.1 21l.8-.4 M21.8 17.7l.6.8 M24 22.1l.5.1"/>
    </>,
  },
  {
    href: '/events', label: 'Events',
    icon: <g transform="rotate(-12 16 16)">
      <path d="m2.6 7.2 26.7-.4.2 6c-4.5.5-4.3 6.2-.2 6.5l.2 5.7-27 .3.1-6.2c4.2-.5 4.6-5.8-.2-6.2Z M21.8 7.6v2.2m0 3v2m0 3v2m0 3v1.7"/>
      <path d="m13.7 10.8 1.5 3.5 3.9.3-3 2.7.8 3.8-3.4-2-3.3 2 .8-3.9-2.9-2.5 3.9-.4Z"/>
    </g>,
  },
  {
    href: '/about', label: 'About',
    icon: <>
      <path d="M17.4 3.2C10.6 1.5 3.2 7.7 3.1 15.6c-.1 7 5.1 12.9 12.6 13.1 7.8.3 13.5-6.6 13.1-13.6C28.5 7.8 22.1 2.8 15 3.6 M12.8 14.2l3.5-.4-.4 8.2m-3.4.2 7-.4"/>
      <circle cx="16.3" cy="9.6" r="1.4" fill="currentColor" stroke="none"/>
    </>,
  },
  {
    href: '/contact', label: 'Contact',
    icon: <path d="M16 29c-2.4-3-10.5-10.6-10.4-16.1C5.7 6.7 10.2 2.7 16 2.8c5.9.1 10.6 4.5 10 10.6-.3 4.9-6.7 11.5-10 15.6Z M20 12.8c.2-5.3-8-5.5-8.1-.1-.2 5.5 8.1 5.5 8.1.1Z M5.3 28.3l4.1-.2m13 .2 4.3-.4"/>,
  },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="cms-nav" aria-label="Main navigation">
      {links.map(({href, label, icon}) => (
        <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>
          <svg viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="currentColor"
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {icon}
          </svg>
          {label.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
