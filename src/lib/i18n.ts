export const locales = ['az', 'ru', 'en'] as const;
export type Locale = typeof locales[number];
export type Translation = readonly [az: string, ru: string, en: string];
export const tr = (locale: Locale, text: Translation) => text[locales.indexOf(locale)];
export const isLocale = (locale: string): locale is Locale => locales.some(item => item === locale);
export const localeNames = { az: 'Azərbaycanca', ru: 'Русский', en: 'English' };
export const intl = { az: 'az-AZ', ru: 'ru-RU', en: 'en-GB' };
export const path = (locale: Locale, slug = '') => `/${locale}/${slug ? slug.replace(/\/$/, '') + '/' : ''}`;
export const currency = (locale: Locale, value: number) =>
  locale === 'az' ? `${new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 }).format(value)} ₼`
    : new Intl.NumberFormat(intl[locale], { style: 'currency', currency: 'AZN', maximumFractionDigits: 0 }).format(value);

const azMonths = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
const weekdays = [
  ['B.e.', 'Ç.a.', 'Ç.', 'C.a.', 'C.', 'Ş.', 'B.'],
  ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'],
  ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
];
export const shortWeekdays = (locale: Locale) => weekdays[locales.indexOf(locale)];

export function calendarDate(locale: Locale, date: Date, displayDay: boolean) {
  if (locale === 'az') return `${displayDay ? `${date.getUTCDate()} ` : ''}${azMonths[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
  return new Intl.DateTimeFormat(intl[locale], {
    timeZone: 'UTC', year: 'numeric', month: 'long', day: displayDay ? 'numeric' : undefined
  }).format(date);
}

export const labels = {
  home: ['Ana səhifə', 'Главная', 'Home'],
  villas: ['Villalar', 'Виллы', 'Villas'],
  destinations: ['İstiqamətlər', 'Направления', 'Destinations'],
  experiences: ['Təcrübələr', 'Впечатления', 'Experiences'],
  architecture: ['Memarlıq və dizayn', 'Архитектура и дизайн', 'Architecture & Design'],
  gallery: ['Qalereya', 'Галерея', 'Gallery'],
  availability: ['Tarix seçimi', 'Календарь', 'Availability'],
  favorites: ['Seçilmişlər', 'Избранное', 'Favorites'],
  compare: ['Müqayisə', 'Сравнение', 'Compare'],
  about: ['Haqqımızda', 'О проекте', 'About'],
  philosophy: ['Fəlsəfəmiz', 'Философия', 'Our Philosophy'],
  journal: ['Jurnal', 'Журнал', 'Journal'],
  contact: ['Əlaqə', 'Контакты', 'Contact'],
  faq: ['Tez-tez verilən suallar', 'Частые вопросы', 'FAQ'],
  privacy: ['Məxfilik siyasəti', 'Конфиденциальность', 'Privacy Policy'],
  terms: ['İstifadə şərtləri', 'Условия использования', 'Terms & Portfolio Notice'],
  signature: ['İmza kolleksiyası', 'Авторская коллекция', 'Signature Collection'],
  coastal: ['Sahil villaları', 'Прибрежные виллы', 'Coastal Villas'],
  mountain: ['Dağ evləri', 'Горные резиденции', 'Mountain Retreats'],
  pool: ['Hovuzlu villalar', 'Виллы с бассейном', 'Private Pool Villas'],
  explore: ['Villaları kəşf edin', 'Посмотреть виллы', 'Explore villas'],
  viewAll: ['Hamısına bax', 'Смотреть все', 'View all'],
  portfolio: ['Portfel konsepti', 'Концепт для портфолио', 'Portfolio concept'],
  demo: ['Villalar, qiymətlər və tarixlər nümayiş məqsədi daşıyır.', 'Виллы, цены и даты представлены для демонстрации.', 'Villas, rates and availability are illustrative.'],
  brand: ['Mənzərəyə uyğun düşünülmüş evlər.', 'Дома, задуманные в единстве с пейзажем.', 'Remarkable homes shaped by their surroundings.'],
  navigation: ['Əsas naviqasiya', 'Основная навигация', 'Main navigation'],
  language: ['Dili seçin', 'Выберите язык', 'Choose language'],
  menu: ['Menyu', 'Меню', 'Menu'],
  close: ['Bağla', 'Закрыть', 'Close'],
  previous: ['Əvvəlki', 'Назад', 'Previous'],
  next: ['Növbəti', 'Вперёд', 'Next'],
  skip: ['Məzmuna keç', 'Перейти к содержанию', 'Skip to content'],
  perNight: ['gecə', 'ночь', 'night'],
  guests: ['Qonaqlar', 'Гости', 'Guests'],
  beds: ['Yataq otaqları', 'Спальни', 'Bedrooms'],
  baths: ['Hamam otaqları', 'Ванные', 'Bathrooms'],
  size: ['Sahə', 'Площадь', 'Floor area'],
  amenities: ['İmkanlar', 'Удобства', 'Amenities'],
  details: ['Villaya bax', 'Подробнее о вилле', 'View villa'],
  otherVillas: ['Yaxın üslublu villalar', 'Виллы в схожем стиле', 'Related villas'],
  save: ['Seçilmişlərə əlavə et', 'Добавить в избранное', 'Save to favorites'],
  unsave: ['Seçilmişlərdən sil', 'Удалить из избранного', 'Remove from favorites'],
  addCompare: ['Müqayisəyə əlavə et', 'Добавить к сравнению', 'Add to comparison'],
  removeCompare: ['Müqayisədən sil', 'Удалить из сравнения', 'Remove from comparison'],
  limit: ['Müqayisə üçün ən çox üç villa seçə bilərsiniz.', 'Можно сравнить до трёх вилл.', 'You can compare up to three villas.'],
  storage: ['Brauzer yaddaşına yazmaq mümkün olmadı.', 'Браузер не сохранил изменения.', 'Your browser could not save the change.'],
  all: ['Hamısı', 'Все', 'All'],
  breadcrumb: ['Səhifənin yolu', 'Путь к странице', 'Breadcrumb'],
  notFound: ['Səhifə tapılmadı', 'Страница не найдена', 'Page not found'],
  back: ['Ana səhifəyə qayıt', 'Вернуться на главную', 'Back to home'],
  developer: ['Tagiyev Dev tərəfindən hazırlanıb', 'Разработка Tagiyev Dev', 'Built by Tagiyev Dev']
} satisfies Record<string, Translation>;

export const t = (locale: Locale, key: keyof typeof labels) => tr(locale, labels[key]);
