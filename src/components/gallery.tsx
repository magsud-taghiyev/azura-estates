'use client';

import { useId, useRef, useState } from 'react';
import { articles, destinations } from '../lib/editorial';
import { t, tr, type Locale, type Translation } from '../lib/i18n';
import { villas } from '../lib/inventory';
import { Icon } from './icon';
import { Photo } from './layout';

const categories = {
  architecture: ['Memarlıq', 'Архитектура', 'Architecture'],
  interiors: ['İnteryerlər', 'Интерьеры', 'Interiors'],
  pools: ['Hovuzlar', 'Бассейны', 'Pools'],
  landscapes: ['Mənzərələr', 'Пейзажи', 'Landscapes'],
  details: ['Detallar', 'Детали', 'Details']
} satisfies Record<string, Translation>;
type Category = keyof typeof categories;
export interface GalleryImage { id: string; alt: Translation; category?: Category }

export const curatedImages: GalleryImage[] = [
  ...villas.map(villa => ({ id: villa.image, alt: villa.alt, category: (villa.amenities.includes('pool') ? 'pools' : 'architecture') as Category })),
  ...articles.map((item, index) => ({ id: item.image, alt: item.alt, category: (['interiors', 'details', 'architecture', 'interiors', 'details', 'pools'] as const)[index] })),
  ...destinations.map(item => ({ id: item.image, alt: item.alt, category: 'landscapes' as const }))
];

export function Gallery({ locale, images = curatedImages, filter = false }: { locale: Locale; images?: GalleryImage[]; filter?: boolean }) {
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const entries = category === 'all' ? images : images.filter(item => item.category === category);
  const active = index === null ? undefined : entries[index];
  const move = (step: number) => setIndex(value => value === null ? value : (value + step + entries.length) % entries.length);
  const openLabel = tr(locale, ['Şəkli böyüt', 'Открыть фотографию', 'Enlarge image']);
  return <>
    {filter && <div className="category-bar" role="group" aria-label={t(locale, 'gallery')}>
      {(['all', ...Object.keys(categories)] as const).map(value => {
        const key = value as Category | 'all';
        return <button key={key} type="button" aria-pressed={category === key} onClick={() => setCategory(key)}>
          {key === 'all' ? t(locale, 'all') : tr(locale, categories[key])}</button>;
      })}
    </div>}
    <div className={`gallery-grid${filter ? ' curated-grid' : ''}`}>
      {entries.map((item, itemIndex) => <button className="gallery-thumb media-box" type="button" key={item.id}
        aria-label={`${openLabel} · ${tr(locale, item.alt)}`} onClick={event => {
          opener.current = event.currentTarget;
          setIndex(itemIndex);
          dialog.current?.showModal();
        }}>
        <Photo id={item.id} alt={tr(locale, item.alt)} sizes="(max-width: 620px) 50vw, 33vw" />
        <span><Icon name="expand" size={19} /></span>
      </button>)}
    </div>
    <dialog ref={dialog} className="lightbox" aria-labelledby={titleId} onClose={() => {
      setIndex(null);
      opener.current?.focus();
    }} onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }
    }}>
      <div className="lightbox-bar"><h2 id={titleId}>{t(locale, 'gallery')}</h2>
        <span aria-live="polite">{index === null ? '' : `${index + 1} / ${entries.length}`}</span>
        <button type="button" className="icon-button" aria-label={t(locale, 'close')} onClick={() => dialog.current?.close()}><Icon name="close" /></button>
      </div>
      {active && <figure className="lightbox-figure">
        <div className="lightbox-image"><Photo id={active.id} alt={tr(locale, active.alt)} /></div>
        <figcaption>{tr(locale, active.alt)}</figcaption>
      </figure>}
      {entries.length > 1 && <div className="lightbox-actions">
        <button type="button" className="button button-outline" onClick={() => move(-1)}><Icon name="left" size={17} />{t(locale, 'previous')}</button>
        <button type="button" className="button button-outline" onClick={() => move(1)}>{t(locale, 'next')}<Icon name="right" size={17} /></button>
      </div>}
    </dialog>
  </>;
}
