import Link from 'next/link';
import { Fragment } from 'react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <Fragment key={`${item.label}-${idx}`}>
            {idx > 0 ? (
              <span className="sep" aria-hidden="true">
                ›
              </span>
            ) : null}
            {item.href && !isLast ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <strong aria-current={isLast ? 'page' : undefined}>{item.label}</strong>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
