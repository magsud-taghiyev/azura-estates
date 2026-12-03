'use client';

import { useState } from 'react';
import { destinations } from '../lib/editorial';
import { currency, intl, path, t, tr, type Locale, type Translation } from '../lib/i18n';
import { amenities, villas, type Villa } from '../lib/inventory';
import { destinationFor, findVillas, sortOptions, type Collection } from '../lib/model';
import { Icon } from './icon';
import { Photo, TextLink } from './layout';
import { updateQuery, updateSelection, useQuery, useSelection, type Selection } from './browser-state';

const copy = {
  search: ['Villa və ya istiqamət axtarın', 'Поиск виллы или направления', 'Search villas or destinations'],
  filters: ['Filtrlər', 'Фильтры', 'Filters'],
  sort: ['Sıralama', 'Сортировка', 'Sort'],
  destination: ['İstiqamət', 'Направление', 'Destination'],
  minimum: ['Minimum qiymət (AZN)', 'Цена от (AZN)', 'Minimum rate (AZN)'],
  maximum: ['Maksimum qiymət (AZN)', 'Цена до (AZN)', 'Maximum rate (AZN)'],
  type: ['Villa növü', 'Тип виллы', 'Villa type'],
  clear: ['Filtrləri sıfırla', 'Сбросить фильтры', 'Clear filters'],
  noVillas: ['Uyğun villa tapılmadı.', 'Подходящих вилл не найдено.', 'No villas match your filters.'],
  noFavorites: ['Hələ sevimli villanız yoxdur.', 'Вы пока не сохранили виллы.', 'You haven’t saved any villas yet.'],
  noCompare: ['Müqayisə üçün üçədək villa seçin.', 'Выберите до трёх вилл для сравнения.', 'Choose up to three villas to compare.'],
  featured: ['İmza villaları əvvəl', 'Сначала авторская коллекция', 'Featured first'],
  low: ['Əvvəl ucuz', 'Сначала дешевле', 'Price low to high'],
  high: ['Əvvəl baha', 'Сначала дороже', 'Price high to low'],
  capacity: ['Qonaq sayına görə', 'По числу гостей', 'Guest capacity'],
  name: ['Ad üzrə', 'По названию', 'Alphabetical'],
  added: ['Siyahıya əlavə edildi.', 'Добавлено в список.', 'Added to your list.'],
  removed: ['Siyahıdan silindi.', 'Удалено из списка.', 'Removed from your list.'],
  rate: ['Nümunə qiymət', 'Ориентировочная цена', 'Illustrative rate'],
  remove: ['Filtri sil', 'Убрать фильтр', 'Remove filter']
} satisfies Record<string, Translation>;

const preferenceCopy = {
  oceanfront: ['Dəniz kənarında', 'У воды', 'Waterfront'],
  mountain: ['Dağ evləri', 'Среди гор', 'Mountain retreats'],
  architecture: ['Fərqli memarlıq', 'Выразительная архитектура', 'Architectural icons'],
  family: ['Ailə üçün', 'Для всей семьи', 'Family escapes'],
  pool: ['Şəxsi hovuz', 'Частный бассейн', 'Private pools'],
  secluded: ['Sakit və tənha', 'Уединённые дома', 'Secluded residences']
} satisfies Record<string, Translation>;

export function PreferenceLinks({ locale }: { locale: Locale }) {
  return <div className="preference-grid">
    {Object.entries(preferenceCopy).map(([key, label]) => <a href={`${path(locale, 'villas')}?preference=${key}`} key={key}>{tr(locale, label)}<Icon name="diagonal" size={17} /></a>)}
  </div>;
}

export function SelectionButton({ locale, villa, kind, compact = false }: {
  locale: Locale; villa: Villa; kind: Selection; compact?: boolean;
}) {
  const selected = useSelection(kind).includes(villa.slug);
  const [notice, setNotice] = useState('');
  const isFav = kind === 'favorites';
  const label = t(locale, isFav ? (selected ? 'unsave' : 'save') : (selected ? 'removeCompare' : 'addCompare'));
  const icon = isFav ? 'heart' : 'compare';
  return <span className={`selection-control selection-${kind}`}>
    <button type="button" className={compact ? 'icon-button' : 'button button-outline'} aria-label={`${label} · ${villa.name}`}
      aria-pressed={selected} title={label} onClick={() => {
        const result = updateSelection(kind, villa.slug);
        setNotice(result === 'limit' || result === 'storage' ? t(locale, result) : tr(locale, copy[result === 'saved' ? 'added' : 'removed']));
      }}><Icon name={icon} size={compact ? 19 : 17} />{!compact && label}</button>
    <span role="status" className={notice === t(locale, 'limit') || notice === t(locale, 'storage') ? 'selection-notice' : 'sr-only'}>{notice}</span>
  </span>;
}

export function VillaCard({ locale, villa }: { locale: Locale; villa: Villa }) {
  const route = path(locale, `villas/${villa.slug}`);
  return <article className="villa-card">
    <div className="villa-visual">
      <a className="media-box" href={route} aria-label={`${t(locale, 'details')} · ${villa.name}`}>
        <Photo id={villa.image} alt={tr(locale, villa.alt)} sizes="(max-width: 620px) 95vw, (max-width: 1000px) 45vw, 30vw" />
      </a>
      <div className="villa-heart"><SelectionButton locale={locale} villa={villa} kind="favorites" compact /></div>
    </div>
    <div className="villa-card-body">
      <p className="eyebrow card-place"><Icon name="location" size={14} />{tr(locale, destinationFor(villa).title)}</p>
      <h3><a href={route}>{villa.name}</a></h3>
      <div className="villa-facts">
        <span title={t(locale, 'guests')}><Icon name="guests" size={17} /><span className="sr-only">{t(locale, 'guests')} </span>{villa.guests}</span>
        <span title={t(locale, 'beds')}><Icon name="bed" size={17} /><span className="sr-only">{t(locale, 'beds')} </span>{villa.beds}</span>
        <span title={t(locale, 'size')}><Icon name="area" size={15} />{villa.area} m²</span>
      </div>
      <div className="villa-bottom">
        <span><strong>{currency(locale, villa.price)}</strong> <small>/ {t(locale, 'perNight')}</small></span>
        <SelectionButton locale={locale} villa={villa} kind="compare" compact />
      </div>
    </div>
  </article>;
}

export function VillaGrid({ locale, items }: { locale: Locale; items: Villa[] }) {
  return <div className="villa-grid">{items.map(villa => <VillaCard key={villa.slug} locale={locale} villa={villa} />)}</div>;
}

export function Catalog({ locale, collection }: { locale: Locale; collection?: Collection }) {
  const query = useQuery();
  const results = findVillas(locale, query, collection);
  const change = (key: string, value: string) => updateQuery(params => {
    if (value) params.set(key, value);
    else params.delete(key);
  });
  const clear = () => updateQuery(params => {
    for (const key of Array.from(params.keys())) params.delete(key);
  });
  const fieldNames: Record<string, string> = {
    q: tr(locale, copy.search), type: tr(locale, copy.type), destination: tr(locale, copy.destination),
    min: tr(locale, copy.minimum), max: tr(locale, copy.maximum), guests: t(locale, 'guests'), beds: t(locale, 'beds'), amenity: t(locale, 'amenities')
  };
  const chipName = (key: string, value: string) => {
    if (key === 'destination') return tr(locale, destinations.find(item => item.slug === value)?.title ?? [value, value, value]);
    if (key === 'type' && (value === 'coastal' || value === 'mountain')) return t(locale, value);
    if (key === 'preference' && Object.hasOwn(preferenceCopy, value)) return tr(locale, preferenceCopy[value as keyof typeof preferenceCopy]);
    if (key === 'amenity' && Object.hasOwn(amenities, value)) return tr(locale, amenities[value as keyof typeof amenities]);
    return fieldNames[key] ? `${fieldNames[key]} · ${value}` : value;
  };
  const active = [...query].filter(([key, value]) => value && (key === 'preference' || Object.hasOwn(fieldNames, key)));
  const resultWord = locale === 'ru' ? ({ one: 'вилла', few: 'виллы', many: 'вилл', other: 'виллы' }[new Intl.PluralRules('ru').select(results.length) as 'one' | 'few' | 'many' | 'other']) : locale === 'az' ? 'villa' : results.length === 1 ? 'villa' : 'villas';
  return <section className="section compact-top"><div className="wrap">
    <div className="catalog-toolbar">
      <label className="search-field"><Icon name="search" size={20} /><span className="sr-only">{tr(locale, copy.search)}</span>
        <input type="search" maxLength={100} placeholder={tr(locale, copy.search)} value={query.get('q') ?? ''} onChange={event => change('q', event.target.value)} /></label>
      <label className="sort-field"><span>{tr(locale, copy.sort)}</span><select value={query.get('sort') ?? 'featured'} onChange={event => change('sort', event.target.value === 'featured' ? '' : event.target.value)}>
        {sortOptions.map(key => <option key={key} value={key}>{tr(locale, copy[key])}</option>)}</select></label>
    </div>
    <details className="filter-panel">
      <summary>{tr(locale, copy.filters)} <Icon name="chevron" size={16} /></summary>
      <div className="filter-grid">
        <label>{tr(locale, copy.destination)}<select value={query.get('destination') ?? ''} onChange={event => change('destination', event.target.value)}>
          <option value="">{t(locale, 'all')}</option>{destinations.map(item => <option key={item.slug} value={item.slug}>{tr(locale, item.title)}</option>)}</select></label>
        <label>{tr(locale, copy.type)}<select value={query.get('type') ?? ''} onChange={event => change('type', event.target.value)}>
          <option value="">{t(locale, 'all')}</option><option value="coastal">{t(locale, 'coastal')}</option><option value="mountain">{t(locale, 'mountain')}</option></select></label>
        {(['min', 'max', 'guests', 'beds'] as const).map(key => <label key={key}>{fieldNames[key]}
          <input type="number" min="0" step="1" value={query.get(key) ?? ''} onChange={event => change(key, event.target.value)} /></label>)}
      </div>
      <fieldset className="amenity-filters"><legend>{t(locale, 'amenities')}</legend>
        {Object.entries(amenities).map(([key, label]) => <label key={key}><input type="checkbox" checked={query.getAll('amenity').includes(key)}
          onChange={event => updateQuery(params => {
            if (event.target.checked) params.append('amenity', key);
            else params.delete('amenity', key);
          })} />{tr(locale, label)}</label>)}
      </fieldset>
    </details>
    <div className="filter-status">
      <p aria-live="polite">{new Intl.NumberFormat(intl[locale]).format(results.length)} {resultWord}</p>
      <div className="active-filters">
        {active.map(([key, value], index) => <button type="button" key={`${key}-${value}-${index}`} onClick={() => updateQuery(params => params.delete(key, value))}
          aria-label={`${tr(locale, copy.remove)} · ${chipName(key, value)}`}>{chipName(key, value)}<Icon name="close" size={13} /></button>)}
        {(active.length > 0 || query.has('sort')) && <button className="clear-filters" type="button" onClick={clear}>{tr(locale, copy.clear)}</button>}
      </div>
    </div>
    {results.length ? <VillaGrid locale={locale} items={results} /> : <p className="empty-state">{tr(locale, copy.noVillas)}</p>}
  </div></section>;
}

export function SelectedVillas({ locale, kind }: { locale: Locale; kind: Selection }) {
  const selected = useSelection(kind);
  const items = selected.flatMap(slug => villas.filter(villa => villa.slug === slug));
  const rows = [
    { label: tr(locale, copy.rate), value: (villa: Villa) => currency(locale, villa.price) },
    { label: tr(locale, copy.destination), value: (villa: Villa) => tr(locale, destinationFor(villa).title) },
    { label: t(locale, 'guests'), value: (villa: Villa) => villa.guests },
    { label: t(locale, 'beds'), value: (villa: Villa) => villa.beds },
    { label: t(locale, 'baths'), value: (villa: Villa) => villa.baths },
    { label: t(locale, 'size'), value: (villa: Villa) => `${villa.area} m²` },
    { label: t(locale, 'amenities'), value: (villa: Villa) => villa.amenities.map(item => tr(locale, amenities[item])).join(' · ') }
  ];
  return <section className="section compact-top"><div className="wrap">
    {!items.length ? <div className="empty-state"><p>{tr(locale, copy[kind === 'compare' ? 'noCompare' : 'noFavorites'])}</p>
      <TextLink href={path(locale, 'villas')}>{t(locale, 'explore')}</TextLink></div> : kind === 'favorites' ? <VillaGrid locale={locale} items={items} /> :
      <div className="compare-scroll" tabIndex={0} role="region" aria-label={t(locale, 'compare')}>
        <table className="compare-table"><caption className="sr-only">{t(locale, 'compare')}</caption>
          <thead><tr><td />{items.map(villa => <th key={villa.slug} scope="col">
            <a href={path(locale, `villas/${villa.slug}`)}><span className="media-box compare-image"><Photo id={villa.image} alt={tr(locale, villa.alt)} sizes="30vw" /></span>{villa.name}</a>
            <SelectionButton locale={locale} villa={villa} kind="compare" compact />
          </th>)}</tr></thead>
          <tbody>{rows.map(row => <tr key={row.label}><th scope="row">{row.label}</th>{items.map(villa => <td key={villa.slug}>{row.value(villa)}</td>)}</tr>)}</tbody>
        </table>
      </div>}
  </div></section>;
}
