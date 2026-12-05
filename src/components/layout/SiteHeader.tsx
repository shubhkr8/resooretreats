'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { formatLocalTime, getUserCityLabel } from '@/lib/time';

const NAV_ITEMS = [
  { href: '/', label: 'Dashboard', match: (p: string) => p === '/' },
  {
    href: '/explore',
    label: 'Explore',
    match: (p: string) => p.startsWith('/explore') || p.startsWith('/country'),
  },
  { href: '/rankings', label: 'Rankings', match: (p: string) => p.startsWith('/rankings') },
  { href: '/unesco', label: 'UNESCO', match: (p: string) => p.startsWith('/unesco') },
  {
    href: '/plan',
    label: '✈ Plan Trip',
    accent: true,
    match: (p: string) => p.startsWith('/plan'),
  },
];

export function SiteHeader() {
  const pathname = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState<{ time: string; zone: string } | null>(null);

  useEffect(() => {
    const update = () => {
      setClock({
        time: formatLocalTime(new Date()),
        zone: getUserCityLabel(),
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            R
          </span>
          <span className="brand-text">
            RESOO <em>RETREATS</em>
          </span>
        </Link>

        <nav
          id="primary-nav"
          aria-label="Primary"
          className={`main-nav${menuOpen ? ' open' : ''}`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.match(pathname);
            const classes = [
              'nav-btn',
              item.accent ? 'accent' : '',
              isActive ? 'active' : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <Link key={item.href} href={item.href} className={classes}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-right">
          <div className="user-clock" title="Your local time">
            <span className="dot" aria-hidden="true" />
            <strong>{clock ? clock.time : '--:--:--'}</strong>
            <small>{clock ? clock.zone : 'local'}</small>
          </div>
          <button
            type="button"
            className="mobile-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  );
}
