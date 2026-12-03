import { articles, destinations, experiences, type Story } from '../lib/editorial';
import { currency, path, t, tr, type Locale } from '../lib/i18n';
import { amenities, villas, type Villa } from '../lib/inventory';
import { collections, destinationFor, relatedVillas, type Collection } from '../lib/model';
import { faq, pageSummaries, values } from '../lib/pages';
import { Catalog, SelectedVillas, SelectionButton, VillaGrid } from './catalog';
import { Availability, ContactForm } from './forms';
import { Gallery, type GalleryImage } from './gallery';
import { DestinationGrid, Home } from './home';
import { Icon } from './icon';
import { Breadcrumbs, PageIntro, Photo, SectionHead, TextLink } from './layout';

function Section({ children }: { children: React.ReactNode }) {
  return <section className="section compact-top"><div className="wrap">{children}</div></section>;
}

const collectionLabel = (locale: Locale, collection: Collection) => t(locale, collection);
const findArticle = (slug: string) => articles.find(item => item.slug === slug);
const findDestination = (slug: string) => destinations.find(item => item.slug === slug);
const findVilla = (slug: string) => villas.find(item => item.slug === slug);

export function describeRoute(locale: Locale, route: string): { title: string; description: string; image?: string } {
  const [section, slug] = route.split('/');
  if (!section) return { title: 'AZURA Estates', description: t(locale, 'brand') };
  const villa = section === 'villas' && findVilla(slug);
  if (villa) return { title: villa.name, description: tr(locale, villa.description), image: villa.image };
  const story = section === 'destinations' ? findDestination(slug) : section === 'journal' ? findArticle(slug) : undefined;
  if (story) return { title: tr(locale, story.title), description: tr(locale, story.summary), image: story.image };
  const key = (section === 'collections' ? slug : section) as keyof typeof pageSummaries;
  return key === '404' || !Object.hasOwn(pageSummaries, key)
    ? { title: t(locale, 'notFound'), description: tr(locale, pageSummaries['404']) }
    : { title: t(locale, key), description: tr(locale, pageSummaries[key]) };
}

function VillaDetail({ locale, villa }: { locale: Locale; villa: Villa }) {
  const destination = destinationFor(villa);
  const gallery: GalleryImage[] = [
    { id: villa.image, alt: villa.alt },
    { id: villa.image.replace(/-(\d)$/, '-room-$1'), alt: [
      `${villa.name} villasının konsept interyeri`, `Концептуальный интерьер ${villa.name}`, `Concept living room at ${villa.name}`
    ] },
    { id: villa.image.replace(/-(\d)$/, '-terrace-$1'), alt: [
      `${villa.name} villasının açıq sahəsinin konsepti`, `Уличное пространство ${villa.name}`, `Concept terrace at ${villa.name}`
    ] }
  ];
  const facts = [['guests', villa.guests], ['beds', villa.beds], ['baths', villa.baths], ['size', `${villa.area} m²`]] as const;
  return <>
    <section className="villa-hero">
      <div className="detail-hero-image"><Photo id={villa.image} alt={tr(locale, villa.alt)} eager /></div>
      <div className="wrap detail-hero-inner">
        <Breadcrumbs locale={locale} parent={{ route: 'villas', label: t(locale, 'villas') }} current={villa.name} />
        <div><p className="eyebrow"><Icon name="location" size={16} />{tr(locale, destination.title)}</p><h1>{villa.name}</h1></div>
      </div>
    </section>
    <section className="section">
      <div className="wrap detail-grid">
        <div className="detail-content">
          <p className="eyebrow">{t(locale, villa.type)}</p>
          <h2>{tr(locale, ['Ev haqqında', 'О доме', 'The residence'])}</h2>
          <p className="detail-description">{tr(locale, villa.description)}</p>
          <dl className="property-facts">{facts.map(([label, value]) => <div key={label}><dt>{t(locale, label)}</dt><dd>{value}</dd></div>)}</dl>
          <h2>{tr(locale, ['Memarlıq hekayəsi', 'Архитектурный замысел', 'Architectural story'])}</h2><p>{tr(locale, villa.story)}</p>
          <h2>{t(locale, 'amenities')}</h2><ul className="property-amenities">{villa.amenities.map(item => <li key={item}><Icon name="check" size={15} />{tr(locale, amenities[item])}</li>)}</ul>
        </div>
        <aside className="surface property-aside">
          <h2>{currency(locale, villa.price)} <small>/ {t(locale, 'perNight')}</small></h2><p>{t(locale, 'demo')}</p>
          <a className="button button-gold" href={`${path(locale, 'availability')}?villa=${villa.slug}`}>{t(locale, 'availability')}<Icon name="diagonal" size={17} /></a>
          <a className="button button-outline" href={`${path(locale, 'contact')}?villa=${villa.slug}`}>{tr(locale, ['Müraciət formasına bax', 'Открыть форму обращения', 'Open inquiry form'])}<Icon name="arrow" size={17} /></a>
          <div className="property-actions"><SelectionButton locale={locale} villa={villa} kind="favorites" /><SelectionButton locale={locale} villa={villa} kind="compare" /></div>
        </aside>
      </div>
    </section>
    <Section><SectionHead title={t(locale, 'gallery')} /><Gallery locale={locale} images={gallery} /></Section>
    <section className="section location-section">
      <div className="wrap">
        <SectionHead title={tr(locale, destination.title)} action={<TextLink href={path(locale, `destinations/${destination.slug}`)}>{t(locale, 'destinations')}</TextLink>} />
        <p className="measure">{tr(locale, destination.paragraphs[0])}</p>
      </div>
    </section>
    <section className="section compact-top"><div className="wrap">
      <SectionHead title={t(locale, 'otherVillas')} /><VillaGrid locale={locale} items={relatedVillas(villa)} />
    </div></section>
  </>;
}

function StoryCard({ locale, item }: { locale: Locale; item: Story }) {
  const href = path(locale, `journal/${item.slug}`);
  return <article>
    <a className="media-box" href={href} aria-label={tr(locale, item.title)}><Photo id={item.image} alt={tr(locale, item.alt)} sizes="(max-width: 620px) 90vw, 30vw" /></a>
    <h3><a href={href}>{tr(locale, item.title)}</a></h3><p>{tr(locale, item.summary)}</p>
  </article>;
}

const articleCategories = [
  ['İşıq', 'Свет', 'Light'], ['Sahil həyatı', 'Жизнь у моря', 'Coastal living'], ['Məkan', 'Пространство', 'Space'],
  ['Mənzərə', 'Ландшафт', 'Landscape'], ['Materiallar', 'Материалы', 'Materials'], ['Qonaqpərvərlik', 'Гостеприимство', 'Hospitality']
] as const;

function EditorialDetail({ locale, story, section }: { locale: Locale; story: Story; section: 'journal' | 'destinations' }) {
  const isArticle = section === 'journal';
  const index = isArticle ? articles.indexOf(story) : -1;
  const related = isArticle ? [articles[(index + 1) % articles.length], articles[(index + 2) % articles.length]] : [];
  const items = villas.filter(villa => villa.destination === story.slug);
  const title = tr(locale, story.title);
  const minutes = Math.max(1, Math.ceil(story.paragraphs.map(item => tr(locale, item)).join(' ').split(/\s+/).length / 170));
  return <>
    <PageIntro locale={locale} title={title} summary={tr(locale, story.summary)} parent={{ route: section, label: t(locale, section) }}
      eyebrow={isArticle ? `${tr(locale, articleCategories[index])} · ${minutes} ${tr(locale, ['dəq oxu', 'мин чтения', 'min read'])}` : undefined} />
    <Section>
      <figure className="media-box story-cover"><Photo id={story.image} alt={tr(locale, story.alt)} eager /></figure>
      <div className="prose article-prose">
        {story.paragraphs.map((paragraph, number) => <p key={paragraph[2]}>{tr(locale, paragraph)}
          {!isArticle && number === 1 && <small className="image-disclosure">{tr(locale, ['Mənzərə konsept təsviridir.', 'Пейзаж представлен концептуальным изображением.', 'The landscape is a concept image.'])}</small>}
        </p>)}
      </div>
      {isArticle ?
        <figure className="media-box supporting-image"><Photo id={related[0].image} alt={tr(locale, related[0].alt)} sizes="(max-width: 760px) 95vw, 62vw" /></figure> :
        <Gallery locale={locale} images={[{ id: story.image, alt: story.alt }, ...items.map(villa => ({ id: villa.image, alt: villa.alt }))]} />}
    </Section>
    <Section>
      <SectionHead title={isArticle ? tr(locale, ['Jurnalda daha çox', 'Другие статьи', 'More from the journal']) : t(locale, 'villas')}
        action={<TextLink href={isArticle ? path(locale, 'journal') : `${path(locale, 'villas')}?destination=${story.slug}`}>{t(locale, 'viewAll')}</TextLink>} />
      {isArticle ? <div className="editorial-cards related-stories">{related.map(item => <StoryCard key={item.slug} locale={locale} item={item} />)}</div> : <VillaGrid items={items} locale={locale} />}
    </Section>
  </>;
}

function CollectionNav({ locale, current }: { locale: Locale; current?: Collection }) {
  return <div className="wrap"><nav className="category-bar" aria-label={t(locale, 'villas')}>
    <a href={path(locale, 'villas')} aria-current={!current ? 'page' : undefined}>{t(locale, 'all')}</a>
    {collections.map(collection => <a key={collection} href={path(locale, `collections/${collection}`)} aria-current={current === collection ? 'page' : undefined}>{collectionLabel(locale, collection)}</a>)}
  </nav></div>;
}

export function SitePage({ locale, route }: { locale: Locale; route: string }) {
  if (!route) return <Home locale={locale} />;
  const [section, slug] = route.split('/');
  const villa = section === 'villas' && findVilla(slug);
  if (villa) return <VillaDetail locale={locale} villa={villa} />;
  const story = section === 'journal' ? findArticle(slug) : section === 'destinations' ? findDestination(slug) : undefined;
  if (story) return <EditorialDetail locale={locale} story={story} section={section === 'journal' ? 'journal' : 'destinations'} />;

  const { title, description } = describeRoute(locale, route);
  const collection = section === 'collections' ? slug as Collection : undefined;
  let body: React.ReactNode;
  switch (section) {
    case 'villas':
    case 'collections':
      body = <><CollectionNav locale={locale} current={collection} /><Catalog locale={locale} collection={collection} /></>;
      break;
    case 'destinations': body = <Section><DestinationGrid locale={locale} /></Section>; break;
    case 'experiences':
      body = <Section><div className="editorial-cards">
        {experiences.map(item => <article key={item.title[2]}>
          <div className="media-box"><Photo id={item.image} alt={tr(locale, item.alt)} sizes="(max-width: 620px) 90vw, 30vw" /></div>
          <h3>{tr(locale, item.title)}</h3><p>{tr(locale, item.summary)}</p>
        </article>)}
      </div></Section>;
      break;
    case 'journal': body = <Section><div className="editorial-cards">{articles.map(item => <StoryCard key={item.slug} locale={locale} item={item} />)}</div></Section>; break;
    case 'architecture':
    case 'philosophy':
    case 'about':
    case 'privacy':
    case 'terms': {
      const cover = section === 'architecture' ? articles[2] : section === 'philosophy' ? articles[3] : section === 'about' ? destinations[0] : undefined;
      body = <Section>
        {cover && <figure className="media-box story-cover"><Photo id={cover.image} alt={tr(locale, cover.alt)} eager /></figure>}
        <div className="prose article-prose">{values[section].map(item => <section key={item.title[2]}>
          <h2>{tr(locale, item.title)}</h2><p>{tr(locale, item.body)}</p>
        </section>)}
        {section === 'about' && <TextLink href={path(locale, 'philosophy')}>{t(locale, 'philosophy')}</TextLink>}
        {section === 'architecture' && <TextLink href={path(locale, 'journal')}>{t(locale, 'journal')}</TextLink>}
        {section === 'philosophy' && <TextLink href={path(locale, 'architecture')}>{t(locale, 'architecture')}</TextLink>}</div>
      </Section>;
      break;
    }
    case 'gallery': body = <Section><Gallery locale={locale} filter /></Section>; break;
    case 'availability': body = <Section><Availability locale={locale} /></Section>; break;
    case 'favorites':
    case 'compare': body = <SelectedVillas locale={locale} kind={section} />; break;
    case 'contact': body = <Section><ContactForm locale={locale} /></Section>; break;
    case 'faq': body = <Section><div className="faq">{faq.map(item => <details key={item.title[2]}>
      <summary>{tr(locale, item.title)}<Icon name="plus" /></summary><p>{tr(locale, item.body)}</p>
    </details>)}</div></Section>; break;
    default: body = <Section><TextLink href={path(locale)}>{t(locale, 'back')}</TextLink></Section>;
  }
  return <>
    <PageIntro locale={locale} title={title} summary={description} eyebrow={section === '404' ? '404' : undefined}
      parent={collection ? { route: 'villas', label: t(locale, 'villas') } : undefined} />
    {body}
  </>;
}
