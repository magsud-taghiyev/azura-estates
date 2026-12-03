import { articles, destinations, experiences } from '../lib/editorial';
import { path, t, tr, type Locale } from '../lib/i18n';
import { villas } from '../lib/inventory';
import { PreferenceLinks, VillaGrid } from './catalog';
import { Icon } from './icon';
import { EditorialSplit, Photo, SectionHead, TextLink } from './layout';

export function Home({ locale }: { locale: Locale }) {
  return <>
    <section className="home-hero">
      <div className="home-hero-image"><Photo id="hero" alt={tr(locale, ['Alatoranlıqda Xəzərə baxan müasir əhəngdaşı villa', 'Современная вилла из известняка у Каспия в сумерках', 'Modern limestone villa overlooking the Caspian at dusk'])} eager /></div>
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">{tr(locale, ['Memarlıq və yaşayış', 'Архитектура и образ жизни', 'Architecture & hospitality'])}</p>
          <h1>{tr(locale, ['Mənzərəyə uyğun', 'Дома в единстве', 'Homes shaped'])}<br />
            <em>{tr(locale, ['düşünülmüş evlər.', 'с пейзажем.', 'by the landscape.'])}</em></h1>
          <p className="hero-description">{tr(locale, ['Xəzər sahilindən dağlara qədər uzanan memarlıq kolleksiyası.', 'Коллекция архитектурных резиденций от берега Каспия до гор.', 'A collection of architectural residences, from the Caspian shore to the quiet of the mountains.'])}</p>
          <div className="hero-buttons">
            <a href={path(locale, 'villas')} className="button button-gold">{t(locale, 'explore')}<Icon name="diagonal" size={17} /></a>
            <a href={path(locale, 'philosophy')} className="button button-outline">{t(locale, 'philosophy')}<Icon name="arrow" size={16} /></a>
          </div>
        </div>
        <div className="hero-bottom">
          <a href="#collection" className="hero-scroll"><Icon name="down" size={17} />{tr(locale, ['Kolleksiyaya bax', 'К коллекции', 'Discover the collection'])}</a>
          <span>{tr(locale, ['Xəzər sahili', 'Каспийское побережье', 'Caspian coast'])} <i /> {t(locale, 'portfolio')}</span>
        </div>
      </div>
    </section>
    <section className="section featured-section" id="collection">
      <div className="wrap">
        <SectionHead eyebrow={tr(locale, ['AZURA kolleksiyası', 'Коллекция AZURA', 'The AZURA collection'])} title={t(locale, 'signature')}
          action={<TextLink href={path(locale, 'collections/signature')}>{tr(locale, ['Kolleksiyaya bax', 'Смотреть коллекцию', 'View the collection'])}</TextLink>} />
        <VillaGrid locale={locale} items={villas.filter(villa => villa.featured)} />
      </div>
    </section>
    <EditorialSplit locale={locale} image="editorial-3" alt={articles[2].alt} eyebrow={['Dizayna baxış', 'Взгляд на дизайн', 'Our approach']}
      title={['Evin xarakterini mənzərə müəyyən edir.', 'Характер дома начинается с ландшафта.', 'A sense of place.']}
      body={['Hər evin planı onu əhatə edən mənzərə ilə başlayır. Daş, işıq və kölgə sadə otaqlara fərqli xarakter verir.', 'Каждый дом начинается с окружающего пейзажа. Камень, свет и тень придают простым комнатам свой характер.', 'Every residence begins with what surrounds it. Stone, daylight and shade give simple rooms a character of their own.']}
      link={{ route: 'architecture', label: t(locale, 'architecture') }} />
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow={tr(locale, ['Sahildən zirvələrə', 'От берега к вершинам', 'From shore to summit'])} title={t(locale, 'destinations')}
          action={<TextLink href={path(locale, 'destinations')}>{t(locale, 'viewAll')}</TextLink>} />
        <DestinationGrid locale={locale} />
      </div>
    </section>
    <section className="story-banner">
      <Photo id="mountain-3" alt={tr(locale, villas[6].alt)} />
      <div className="wrap">
        <h2>{tr(locale, ['Mənzərənin ritmi ilə.', 'В ритме пейзажа.', 'At the pace of the landscape.'])}</h2>
        <a href={path(locale, 'experiences')} className="button button-outline">{t(locale, 'experiences')}<Icon name="diagonal" size={17} /></a>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <SectionHead title={tr(locale, ['Sizə uyğun evi tapın', 'Найдите свой дом', 'Find a place that suits you'])} />
        <PreferenceLinks locale={locale} />
      </div>
    </section>
    <section className="section home-experiences">
      <div className="wrap">
        <SectionHead title={t(locale, 'experiences')} action={<TextLink href={path(locale, 'experiences')}>{t(locale, 'viewAll')}</TextLink>} />
        <div className="editorial-cards">
          {[experiences[0], experiences[2], experiences[4]].map(item => <article key={item.image}>
            <div className="media-box"><Photo id={item.image} alt={tr(locale, item.alt)} sizes="(max-width: 620px) 90vw, 30vw" /></div>
            <h3>{tr(locale, item.title)}</h3><p>{tr(locale, item.summary)}</p>
          </article>)}
        </div>
      </div>
    </section>
    <div className="closing-cta paper">
      <div className="wrap"><h2>{tr(locale, ['Kolleksiyanı kəşf edin.', 'Познакомьтесь с коллекцией.', 'Explore the collection.'])}</h2>
        <TextLink href={path(locale, 'villas')}>{t(locale, 'explore')}</TextLink></div>
    </div>
  </>;
}

export function DestinationGrid({ locale }: { locale: Locale }) {
  return <div className="destination-grid">{destinations.map(item =>
    <a className="destination-card media-box" href={path(locale, `destinations/${item.slug}`)} key={item.slug}>
      <Photo id={item.image} alt="" sizes="(max-width: 620px) 90vw, (max-width: 950px) 45vw, 31vw" />
      <div><h3>{tr(locale, item.title)}</h3><Icon name="diagonal" size={22} /></div>
    </a>
  )}</div>;
}
