'use client';

import { useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { calendarDate, currency, shortWeekdays, t, tr, type Locale, type Translation } from '../lib/i18n';
import { villas } from '../lib/inventory';
import { isUnavailable, isoDay, parseDay, shiftDay, stay, todayInBaku } from '../lib/model';
import { updateQuery, useQuery } from './browser-state';
import { Icon } from './icon';

const calendarCopy = {
  villa: ['Villa', 'Вилла', 'Villa'],
  start: ['Gəliş', 'Заезд', 'Check-in'],
  end: ['Gediş', 'Выезд', 'Check-out'],
  nights: ['Gecələrin sayı', 'Количество ночей', 'Nights'],
  total: ['Nümunə yekun qiymət', 'Ориентировочный итог', 'Indicative total'],
  blocked: ['Bağlı tarixlər', 'Недоступные даты', 'Unavailable dates'],
  invalid: ['Mövcud gecələrdən ibarət, 30 gecəyədək tarix aralığı seçin.', 'Выберите период из доступных ночей, не более 30 ночей.', 'Choose a range of available nights, up to 30 nights.'],
  instruction: ['Gəliş və gediş tarixlərini seçin. Bu təqvimdə nümunə məlumatlar göstərilir.', 'Выберите даты заезда и выезда. В календаре демонстрационные данные.', 'Select check-in and check-out. This calendar uses demonstration data.'],
  reset: ['Tarixləri sil', 'Сбросить даты', 'Clear dates'],
  choose: ['Qiyməti görmək üçün tarix seçin.', 'Выберите даты, чтобы увидеть стоимость.', 'Choose dates to preview the total.']
} satisfies Record<string, Translation>;
const subscribeToToday = (refresh: () => void) => {
  const timer = window.setInterval(refresh, 60_000);
  return () => window.clearInterval(timer);
};
const initialDate = () => '';
const monthFrom = (day: string) => day.slice(0, 7) + '-01';
function shiftMonth(day: string, amount: number) {
  const current = parseDay(day);
  return isoDay(new Date(Date.UTC(current.getUTCFullYear(), current.getUTCMonth() + amount, 1)));
}

export function Availability({ locale }: { locale: Locale }) {
  const query = useQuery();
  const villa = villas.find(item => item.slug === query.get('villa')) ?? villas[0];
  return <AvailabilityCalendar key={villa.slug} locale={locale} villa={villa} />;
}

function AvailabilityCalendar({ locale, villa }: { locale: Locale; villa: typeof villas[number] }) {
  const today = useSyncExternalStore(subscribeToToday, todayInBaku, initialDate);
  const [month, setMonth] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [error, setError] = useState(false);
  const current = month || monthFrom(today);
  const first = today ? parseDay(current).getUTCDay() : 1;
  const blanks = (first + 6) % 7;
  const nextMonth = today ? shiftMonth(current, 1) : '';
  const days = today ? Number(shiftDay(nextMonth, -1).slice(-2)) : 0;
  const estimate = stay(villa, checkIn, checkOut, today);
  const display = (day: string) => day ? calendarDate(locale, parseDay(day), true) : '—';
  const text = (key: keyof typeof calendarCopy) => tr(locale, calendarCopy[key]);

  function selectDate(day: string) {
    setError(false);
    if (!checkIn || checkOut || day <= checkIn) {
      if (isUnavailable(day, villa.availabilitySeed)) return;
      setCheckIn(day);
      setCheckOut('');
      return;
    }
    if (stay(villa, checkIn, day, today)) setCheckOut(day);
    else setError(true);
  }

  return <div className="availability-layout">
    <div className="calendar surface">
      <label className="calendar-villa">{text('villa')}<select value={villa.slug} onChange={event => updateQuery(params => params.set('villa', event.target.value))}>
        {villas.map(item => <option value={item.slug} key={item.slug}>{item.name}</option>)}</select></label>
      <div className="calendar-top">
        <button type="button" className="icon-button" aria-label={t(locale, 'previous')} disabled={!today || current <= monthFrom(today)} onClick={() => setMonth(shiftMonth(current, -1))}><Icon name="left" /></button>
        <h2 aria-live="polite">{today ? calendarDate(locale, parseDay(current), false) : ' '}</h2>
        <button type="button" className="icon-button" aria-label={t(locale, 'next')} disabled={!today} onClick={() => setMonth(nextMonth)}><Icon name="right" /></button>
      </div>
      <div className="calendar-grid" role="group" aria-label={t(locale, 'availability')}>
        {shortWeekdays(locale).map(day => <span className="weekday" key={day}>{day}</span>)}
        {Array.from({ length: blanks }, (_, index) => <span aria-hidden="true" key={`blank-${index}`} />)}
        {Array.from({ length: days }, (_, index) => {
          const day = shiftDay(current, index);
          const blocked = isUnavailable(day, villa.availabilitySeed);
          const range = Boolean(checkIn && checkOut && day > checkIn && day < checkOut);
          const endpoint = day === checkIn || day === checkOut;
          const mayCheckOut = Boolean(checkIn && !checkOut && day > checkIn);
          return <button key={day} type="button" className={`calendar-day${range ? ' in-range' : ''}${endpoint ? ' endpoint' : ''}${blocked ? ' blocked' : ''}`}
            disabled={day < today || (blocked && !mayCheckOut && !endpoint)} aria-label={`${display(day)}${blocked ? ` · ${text('blocked')}` : ''}`}
            aria-current={day === today ? 'date' : undefined} aria-pressed={endpoint} data-date={day} onClick={() => selectDate(day)}>{index + 1}</button>;
        })}
      </div>
      <div className="calendar-help"><span><i aria-hidden="true" />{text('blocked')}</span>
        {(checkIn || error) && <button type="button" onClick={() => { setCheckIn(''); setCheckOut(''); setError(false); }}>{text('reset')}</button>}</div>
      <p role="status" className={error ? 'field-error' : 'sr-only'}>{error ? text('invalid') : ''}</p>
    </div>
    <aside className="surface stay-summary">
      <h2>{villa.name}</h2><p>{text('instruction')}</p>
      <label htmlFor="stay-guests">{t(locale, 'guests')}</label>
      <select id="stay-guests" value={guests} onChange={event => setGuests(Number(event.target.value))}>
        {Array.from({ length: villa.guests }, (_, index) => <option key={index} value={index + 1}>{index + 1}</option>)}</select>
      <dl aria-live="polite"><div><dt>{text('start')}</dt><dd>{display(checkIn)}</dd></div>
        <div><dt>{text('end')}</dt><dd>{display(checkOut)}</dd></div>
        {estimate && <><div><dt>{text('nights')}</dt><dd>{estimate.nights}</dd></div>
          <div className="stay-total"><dt>{text('total')}</dt><dd>{currency(locale, estimate.total)}</dd></div></>}
      </dl>
      {!estimate && <p>{text('choose')}</p>}
    </aside>
  </div>;
}

const contactCopy = {
  demo: ['Nümayiş formasıdır. Məlumat brauzerdən göndərilmir və saxlanılmır.', 'Это демонстрационная форма. Введённые данные не отправляются и не сохраняются.', 'This demo form validates details in your browser without transmitting or storing them.'],
  name: ['Adınız', 'Имя', 'Name'],
  email: ['E-poçt', 'Электронная почта', 'Email'],
  type: ['Müraciətin mövzusu', 'Тема обращения', 'Inquiry type'],
  property: ['Villa (istəyə bağlı)', 'Вилла (необязательно)', 'Villa (optional)'],
  message: ['Mesaj', 'Сообщение', 'Message'],
  choose: ['Seçin', 'Выберите', 'Select'],
  general: ['Ümumi sual', 'Общий вопрос', 'General question'],
  design: ['Dizayn barədə', 'О дизайне', 'Design inquiry'],
  demoProperty: ['Villa konsepti barədə', 'О концепте виллы', 'Villa concept'],
  consent: ['Formanın nümayiş məqsədli olduğunu başa düşürəm.', 'Я понимаю, что форма предназначена для демонстрации.', 'I understand this form is for demonstration.'],
  validate: ['Formanı yoxla', 'Проверить форму', 'Validate form'],
  validated: ['Forma yoxlanıldı. Məlumat heç yerə göndərilmədi.', 'Форма проверена. Данные никуда не отправлены.', 'Form validated. No message was sent.'],
  required: ['Bu sahəni doldurun.', 'Заполните это поле.', 'Complete this field.'],
  invalidEmail: ['Düzgün e-poçt ünvanı daxil edin.', 'Введите корректный адрес электронной почты.', 'Enter a valid email address.']
} satisfies Record<string, Translation>;
type Field = 'name' | 'email' | 'type' | 'message' | 'consent';
const requiredFields: Field[] = ['name', 'email', 'type', 'message', 'consent'];

export function ContactForm({ locale }: { locale: Locale }) {
  const query = useQuery();
  const villa = villas.find(item => item.slug === query.get('villa'));
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [validated, setValidated] = useState(false);
  const notice = useRef<HTMLParagraphElement>(null);
  const text = (key: keyof typeof contactCopy) => tr(locale, contactCopy[key]);
  const fieldProps = (name: Field) => ({
    name, id: `contact-${name}`, required: true, 'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `error-${name}` : undefined
  });
  const error = (name: Field) => errors[name] && <span className="field-error" id={`error-${name}`}>{errors[name]}</span>;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidated(false);
    const form = event.currentTarget;
    const values = new FormData(form);
    const nextErrors: Partial<Record<Field, string>> = {};
    for (const field of requiredFields) {
      if (!String(values.get(field) ?? '').trim()) nextErrors[field] = text('required');
    }
    const email = form.elements.namedItem('email');
    if (email instanceof HTMLInputElement && email.validity.typeMismatch) nextErrors.email = text('invalidEmail');
    setErrors(nextErrors);
    const first = requiredFields.find(field => nextErrors[field]);
    if (first) {
      const input = form.elements.namedItem(first);
      if (input instanceof HTMLElement) requestAnimationFrame(() => input.focus());
    } else {
      setValidated(true);
      form.reset();
      requestAnimationFrame(() => notice.current?.focus());
    }
  }

  return <form className="contact-form surface" method="dialog" noValidate onSubmit={submit} onChange={() => { if (validated) setValidated(false); }}>
    <p className="form-note">{text('demo')}</p>
    <div className="contact-fields">
      <label>{text('name')}<input {...fieldProps('name')} autoComplete="name" maxLength={100} />{error('name')}</label>
      <label>{text('email')}<input {...fieldProps('email')} type="email" autoComplete="email" maxLength={254} />{error('email')}</label>
      <label>{text('type')}<select {...fieldProps('type')} defaultValue=""><option value="">{text('choose')}</option>
        {(['general', 'design', 'demoProperty'] as const).map(item => <option key={item} value={item}>{text(item)}</option>)}</select>{error('type')}</label>
      <label>{text('property')}<select name="villa" key={villa?.slug ?? 'none'} defaultValue={villa?.slug ?? ''}><option value="">—</option>
        {villas.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label>
    </div>
    <label>{text('message')}<textarea {...fieldProps('message')} rows={5} maxLength={2000} />{error('message')}</label>
    <label className="consent"><input {...fieldProps('consent')} type="checkbox" /><span>{text('consent')}{error('consent')}</span></label>
    <button className="button button-gold" type="submit">{text('validate')}<Icon name="arrow" size={17} /></button>
    <p className={validated ? 'form-feedback' : 'sr-only'} role="status" tabIndex={-1} ref={notice}>{validated ? text('validated') : ''}</p>
  </form>;
}
