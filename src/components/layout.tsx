import Image from 'next/image';
import type { ReactNode } from 'react';
import { path, t, tr, type Locale, type Translation } from '../lib/i18n';
import { Icon } from './icon';

export function Photo({ id, alt, sizes = '100vw', eager = false, className }: {
  id: string; alt: string; sizes?: string; eager?: boolean; className?: string;
}) {
  const isHero = id === 'hero';
  return <picture className={className}>
    {isHero && <source media="(max-width: 600px)" srcSet="/images/hero-mobile.webp" />}
    <Image src={`/images/${id}.webp`} fill sizes={sizes} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />
  </picture>;
}

export function Footer({ locale }: { locale: Locale }) {
  const groups = [
    { title: ['Kolleksiya', 'Коллекция', 'Collection'] as const, links: ['villas', 'destinations', 'experiences', 'gallery', 'availability'] as const },
    { title: ['AZURA', 'AZURA', 'AZURA'] as const, links: ['about', 'philosophy', 'architecture', 'journal'] as const },
    { title: ['Məlumat', 'Информация', 'Information'] as const, links: ['contact', 'faq', 'privacy', 'terms'] as const }
  ];
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-main">
        <div className="footer-brand">
          <a href={path(locale)} aria-label={`AZURA Estates · ${t(locale, 'home')}`}><Image src="/branding/logo-horizontal.svg" alt="" width={160} height={48} /></a>
          <p>{t(locale, 'brand')}</p><small>{t(locale, 'demo')}</small>
        </div>
        <nav aria-label={tr(locale, ['Alt menyu', 'Навигация в подвале', 'Footer navigation'])} className="footer-nav">
          {groups.map(group => <div key={group.title[2]}>
            <h2>{tr(locale, group.title)}</h2><ul>{group.links.map(item => <li key={item}><a href={path(locale, item)}>{t(locale, item)}</a></li>)}</ul>
          </div>)}
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© AZURA Estates — {t(locale, 'portfolio')}</span>
        <a href="https://tagiyevdev.site/" target="_blank" rel="noopener noreferrer">Tagiyev Dev</a>
      </div>
    </div>
  </footer>;
}

export function TextLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a className={`text-link ${className}`} href={href}>{children}<Icon name="diagonal" size={16} /></a>;
}

export function Breadcrumbs({ locale, parent, current }: { locale: Locale; parent?: { route: string; label: string }; current: string }) {
  return <nav className="breadcrumbs" aria-label={t(locale, 'breadcrumb')}>
    <ol><li><a href={path(locale)}>{t(locale, 'home')}</a></li>
      {parent && <li><Icon name="right" size={13} /><a href={path(locale, parent.route)}>{parent.label}</a></li>}
      <li aria-current="page"><Icon name="right" size={13} />{current}</li></ol>
  </nav>;
}

export function PageIntro({ locale, title, summary, eyebrow, parent }: {
  locale: Locale; title: string; summary?: string; eyebrow?: string; parent?: { route: string; label: string };
}) {
  return <section className="page-intro">
    <div className="wrap">
      <Breadcrumbs locale={locale} current={title} parent={parent} />
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>{summary && <p className="intro-summary">{summary}</p>}
    </div>
  </section>;
}

export function SectionHead({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return <div className="section-heading">
    <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div>{action}
  </div>;
}

export function EditorialSplit({ locale, image, alt, eyebrow, title, body, link }: {
  locale: Locale; image: string; alt: Translation; eyebrow?: Translation; title: Translation; body: Translation;
  link?: { route: string; label: string };
}) {
  return <section className="paper editorial-split">
    <div className="wrap editorial-grid">
      <figure className="editorial-image"><Photo id={image} alt={tr(locale, alt)} sizes="(max-width: 760px) 95vw, 48vw" /></figure>
      <div className="editorial-copy">
        {eyebrow && <p className="eyebrow">{tr(locale, eyebrow)}</p>}
        <h2>{tr(locale, title)}</h2><p>{tr(locale, body)}</p>
        {link && <TextLink href={path(locale, link.route)}>{link.label}</TextLink>}
      </div>
    </div>
  </section>;
}
