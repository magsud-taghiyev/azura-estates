'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { localeNames, locales, path, t, type Locale } from '../lib/i18n';
import { Icon } from './icon';
import { useQuery } from './browser-state';

const mainLinks = ['villas', 'destinations', 'experiences', 'journal', 'about'] as const;
const extraLinks = ['architecture', 'gallery', 'availability', 'compare', 'contact'] as const;

function Flag({ locale }: { locale: Locale }) {
  return <Image src={`/flags/${locale}.svg`} className="flag" width={22} height={15} alt="" />;
}

export function LanguageMenu({ locale, route }: { locale: Locale; route: string }) {
  const [open, setOpen] = useState(false);
  const query = useQuery().toString();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const options = useRef<HTMLAnchorElement[]>([]);
  const initialFocus = useRef<number | null>(null);

  function dismiss(restore: boolean) {
    setOpen(false);
    if (restore) trigger.current?.focus();
  }
  useEffect(() => {
    if (!open) return;
    if (initialFocus.current !== null) {
      options.current[initialFocus.current]?.focus();
      initialFocus.current = null;
    }
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  function navigate(event: KeyboardEvent, index?: number) {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      dismiss(true);
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const first = event.key === 'Home';
    const last = event.key === 'End';
    const delta = event.key === 'ArrowUp' ? -1 : 1;
    const target = first ? 0 : last ? locales.length - 1 :
      index === undefined ? locales.indexOf(locale) : (index + delta + locales.length) % locales.length;
    if (open) options.current[target]?.focus();
    else {
      initialFocus.current = target;
      setOpen(true);
    }
  }

  function remember(item: Locale) {
    try { localStorage.setItem('azura.locale', item); } catch { /* Direct links still work. */ }
  }

  return <div className="language" ref={root} onBlur={event => {
    if (event.relatedTarget instanceof Node && !root.current?.contains(event.relatedTarget)) dismiss(false);
  }}>
    <button className="language-trigger" type="button" ref={trigger} aria-label={`${t(locale, 'language')} · ${locale.toUpperCase()} · ${localeNames[locale]}`} aria-expanded={open}
      aria-controls="language-options" onClick={() => setOpen(value => !value)} onKeyDown={event => navigate(event)}>
      <Flag locale={locale} /><span>{locale.toUpperCase()}</span><Icon name="chevron" size={13} />
    </button>
    <ul className="language-options" id="language-options" hidden={!open}>
      {locales.map((item, index) => <li key={item}>
        <a ref={node => { if (node) options.current[index] = node; }} href={path(item, route) + (query ? `?${query}` : '')}
          aria-current={item === locale ? 'true' : undefined} hrefLang={item} lang={item}
          onKeyDown={event => navigate(event, index)} onClick={() => remember(item)}>
          <Flag locale={item} /><span>{localeNames[item]}</span>{item === locale && <Icon name="check" size={14} />}
        </a>
      </li>)}
    </ul>
  </div>;
}

export function Header({ locale, route }: { locale: Locale; route: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobile = useRef<HTMLDivElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!mobileOpen) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !mobile.current?.contains(event.target)) setMobileOpen(false);
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [mobileOpen]);
  const directory = route.split('/')[0];
  return <header className={`site-header${route === '' ? ' over-hero' : ''}`}>
    <div className="header-inner">
      <a href={path(locale)} className="brand-mark" aria-label={`AZURA Estates · ${t(locale, 'home')}`}><Image src="/branding/logo-horizontal.svg" width={145} height={43} alt="" priority /></a>
      <nav className="desktop-nav" aria-label={t(locale, 'navigation')}>
        {mainLinks.map(item => <a href={path(locale, item)} key={item} aria-current={directory === item ? 'page' : undefined}>{t(locale, item)}</a>)}
      </nav>
      <div className="header-actions">
        <LanguageMenu locale={locale} route={route} />
        <a href={path(locale, 'favorites')} className="icon-button header-favorite" aria-label={t(locale, 'favorites')}><Icon name="heart" size={19} /></a>
        <a href={path(locale, 'compare')} className="icon-button header-compare" aria-label={t(locale, 'compare')}><Icon name="compare" size={18} /></a>
        <a href={path(locale, 'villas')} className="button button-outline header-cta">{t(locale, 'explore')}<Icon name="diagonal" size={14} /></a>
        <div className="mobile-nav" ref={mobile} onKeyDown={event => {
          if (event.key === 'Escape' && mobileOpen) {
            event.preventDefault();
            setMobileOpen(false);
            mobileTrigger.current?.focus();
          }
        }}>
          <button type="button" className="icon-button" aria-label={t(locale, 'menu')} aria-expanded={mobileOpen} aria-controls="mobile-navigation"
            ref={mobileTrigger} onClick={() => setMobileOpen(value => !value)}><Icon name={mobileOpen ? 'close' : 'menu'} size={24} /></button>
          <nav id="mobile-navigation" aria-label={t(locale, 'navigation')} hidden={!mobileOpen}>
            {(['home', ...mainLinks, ...extraLinks, 'favorites'] as const).map(item => <a href={path(locale, item === 'home' ? '' : item)} key={item}
              aria-current={directory === (item === 'home' ? '' : item) ? 'page' : undefined} onClick={() => setMobileOpen(false)}>
              {t(locale, item)}<Icon name="arrow" size={16} />
            </a>)}
          </nav>
        </div>
      </div>
    </div>
  </header>;
}
