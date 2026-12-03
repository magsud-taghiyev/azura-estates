import type { Translation } from './i18n.ts';

export const amenities = {
  pool: ['Şəxsi hovuz', 'Частный бассейн', 'Private pool'],
  sea: ['Dəniz mənzərəsi', 'Вид на море', 'Sea view'],
  fireplace: ['Kamin', 'Камин', 'Fireplace'],
  terrace: ['Terras', 'Терраса', 'Terrace'],
  garden: ['Bağ', 'Сад', 'Garden'],
  sauna: ['Sauna', 'Сауна', 'Sauna'],
  stepfree: ['Pilləsiz giriş', 'Вход без ступеней', 'Step-free entrance'],
  dining: ['Açıq havada yemək sahəsi', 'Обеденная зона на воздухе', 'Outdoor dining']
} satisfies Record<string, Translation>;
export type Amenity = keyof typeof amenities;
export type PropertyType = 'coastal' | 'mountain';
export interface Villa {
  slug: string;
  name: string;
  destination: string;
  type: PropertyType;
  price: number;
  guests: number;
  beds: number;
  baths: number;
  area: number;
  amenities: Amenity[];
  featured: boolean;
  secluded: boolean;
  architectural: boolean;
  availabilitySeed: number;
  image: string;
  editorial: string[];
  description: Translation;
  story: Translation;
  alt: Translation;
}
export const villas: Villa[] = [
  {
    slug: 'azure-cliff-residence', name: 'Azure Cliff Residence', destination: 'baku-coast', type: 'coastal',
    price: 980, guests: 8, beds: 4, baths: 4, area: 390, featured: true, secluded: false, architectural: true, availabilitySeed: 4, image: 'coast-1',
    amenities: ['pool', 'sea', 'terrace', 'dining'], editorial: ['editorial-1', 'editorial-5'],
    description: ['Abşeron qayalıqlarında yerləşən bu evin terrasından Xəzərin açıq üfüqü görünür.', 'Терраса этого дома на скалах Апшерона открывает вид на широкий горизонт Каспия.', 'Set on the pale rock of Absheron, this house opens to an uninterrupted Caspian horizon.'],
    story: ['Açıq əhəngdaşı terrasdan qonaq otağına keçir. Uzun hovuz dənizə paralel uzanaraq evin əsas xəttini davam etdirir.', 'Светлый известняк продолжается с террасы в гостиную. Длинный бассейн идёт параллельно морю и поддерживает главную ось дома.', 'Pale limestone runs from the terrace into the living room. A long pool follows the shoreline and extends the main axis of the house.'],
    alt: ['Qayalı sahildə hovuzlu əhəngdaşı villa', 'Известняковая вилла с бассейном у скалистого берега', 'Limestone villa and pool on a rocky coast']
  },
  {
    slug: 'caspian-horizon-villa', name: 'Caspian Horizon Villa', destination: 'caspian-retreats', type: 'coastal',
    price: 760, guests: 6, beds: 3, baths: 3, area: 285, featured: true, secluded: true, architectural: false, availabilitySeed: 7, image: 'coast-2',
    amenities: ['pool', 'sea', 'terrace', 'stepfree'], editorial: ['editorial-1', 'editorial-2'],
    description: ['Alçaq damlı bu villa qumlu sahilə açılır. Axşam dənizin rəngi bütün otaqlara yayılır.', 'Низкая вилла обращена к песчаному берегу. К вечеру отражённый свет Каспия заполняет комнаты.', 'A low silhouette and broad glazing frame the dunes and the last blue of the Caspian evening.'],
    story: ['Trabertin divarlar və taxta jalüzlər günün istisini yumşaldır. Evdə əsas otaqlar vahid səviyyədə yerləşir.', 'Травертиновые стены и деревянные жалюзи смягчают дневной зной. Основные комнаты расположены на одном уровне.', 'Travertine walls and timber screens soften the daytime heat. The principal rooms share one level.'],
    alt: ['Xəzər sahilində alçaq travertin villa', 'Низкая травертиновая вилла на берегу Каспия', 'Low travertine villa beside the Caspian Sea']
  },
  {
    slug: 'solstice-retreat', name: 'Solstice Retreat', destination: 'gabala-highlands', type: 'mountain',
    price: 680, guests: 6, beds: 3, baths: 2, area: 245, featured: true, secluded: false, architectural: false, availabilitySeed: 11, image: 'mountain-1',
    amenities: ['pool', 'garden', 'fireplace', 'terrace'], editorial: ['editorial-4', 'editorial-6'],
    description: ['Qəbələ dağlarının ətəyindəki taxta ev çəmənliyə və ağacların arasındakı açıq mənzərəyə baxır.', 'Деревянный дом у подножия гор Габалы смотрит на луг и просветы между деревьями.', 'A timber retreat in a Gabala meadow takes in both the foothills and the light between the trees.'],
    story: ['Cənuba baxan eyvan günorta kölgə verir. Axşam isə kamin ətrafındakı otaqlar yığcam və sakit bir məkana çevrilir.', 'Южная веранда даёт тень в полдень. Вечером комнаты вокруг камина становятся камерным уголком дома.', 'A south-facing veranda gives shade at midday. After dark the rooms around the fireplace become the intimate centre of the house.'],
    alt: ['Dağ çəmənliyində taxta ev və hovuz', 'Деревянный дом и бассейн на горном лугу', 'Timber home and pool in a mountain meadow']
  },
  {
    slug: 'the-stone-pavilion', name: 'The Stone Pavilion', destination: 'shamakhi-landscapes', type: 'mountain',
    price: 820, guests: 8, beds: 4, baths: 3, area: 330, featured: true, secluded: true, architectural: true, availabilitySeed: 17, image: 'mountain-2',
    amenities: ['fireplace', 'terrace', 'garden', 'dining'], editorial: ['editorial-3', 'editorial-5'],
    description: ['Şamaxının dalğalı təpələri arasında yerləşən daş ev daxili həyətin ətrafında qurulub.', 'Каменный дом среди пологих холмов Шемахи выстроен вокруг внутреннего двора.', 'A stone residence folds around a sheltered courtyard in the rolling hills of Shamakhi.'],
    story: ['Daş divarların qalınlığı keçidlərdə hiss olunur. Dərin açılışlar işığı səhərdən axşama qədər fərqli bucaqlarla içəri buraxır.', 'Толщина каменных стен ощущается в переходах. Свет проходит сквозь глубокие проёмы и меняет направление в течение дня.', 'The depth of the stone walls is felt in the passages. Deep openings let the light arrive at a different angle as the day goes on.'],
    alt: ['Şamaxı təpələrində daş pavilyon', 'Каменный павильон среди холмов Шемахи', 'Stone pavilion among the hills of Shamakhi']
  },
  {
    slug: 'aurelia-coast-house', name: 'Aurelia Coast House', destination: 'mediterranean-escapes', type: 'coastal',
    price: 1180, guests: 10, beds: 5, baths: 4, area: 450, featured: false, secluded: false, architectural: true, availabilitySeed: 20, image: 'coast-3',
    amenities: ['pool', 'sea', 'garden', 'dining'], editorial: ['editorial-2', 'editorial-6'],
    description: ['Aurelia pilləli terrasları və zeytun ağaclarının kölgəsi ilə Aralıq dənizi sahilinə enir.', 'Ступенчатые террасы Aurelia спускаются к Средиземному морю под тенью олив.', 'Aurelia steps down toward the Mediterranean through terraces sheltered by olive trees.'],
    story: ['Həyətin mərkəzindəki masa ailə və dostları bir yerə yığır. Onun ətrafında əsas otaqlar yamacın təbii pillələrini izləyir.', 'Стол во дворе собирает семью и друзей. Основные комнаты вокруг него повторяют естественные уступы склона.', 'A courtyard table gathers family and friends. The main rooms around it follow the existing contours of the slope.'],
    alt: ['Zeytun ağacları arasında terraslı sahil evi', 'Дом с террасами среди олив у моря', 'Terraced coastal house among olive trees']
  },
  {
    slug: 'meridian-residence', name: 'Meridian Residence', destination: 'baku-coast', type: 'coastal',
    price: 890, guests: 6, beds: 3, baths: 3, area: 305, featured: false, secluded: false, architectural: true, availabilitySeed: 23, image: 'coast-4',
    amenities: ['sea', 'pool', 'stepfree', 'terrace'], editorial: ['editorial-3', 'editorial-1'],
    description: ['Meridianın əyri daş divarı Abşeron küləyindən qorunan həyəti qucaqlayır.', 'Изогнутая каменная стена Meridian обнимает двор, укрытый от апшеронского ветра.', 'A curved stone wall shelters Meridian’s central courtyard from the Absheron wind.'],
    story: ['Dar su aynası səmanın rəngini daş divarlara əks etdirir. Həyətin o biri ucundan sahilə geniş baxış açılır.', 'Узкое зеркало воды отражает цвет неба на каменных стенах. С другого края двора открывается широкий вид на берег.', 'A narrow reflecting pool carries the colour of the sky up the stone walls. At the far end, the courtyard opens to a broad view of the shore.'],
    alt: ['Dənizə açılan əyri daş həyət', 'Криволинейный каменный двор с видом на море', 'Curved stone courtyard looking out to sea']
  },
  {
    slug: 'terra-alta-villa', name: 'Terra Alta Villa', destination: 'alpine-sanctuaries', type: 'mountain',
    price: 1060, guests: 8, beds: 4, baths: 3, area: 365, featured: false, secluded: true, architectural: true, availabilitySeed: 27, image: 'mountain-3',
    amenities: ['sauna', 'fireplace', 'garden', 'terrace'], editorial: ['editorial-4', 'editorial-5'],
    description: ['Alp vadisinin üstündəki daş ev yamacın formasını qoruyan alçaq bir siluetə malikdir.', 'Низкий каменный дом над альпийской долиной повторяет форму склона.', 'Above an Alpine valley, low slate walls follow the line of the slope.'],
    story: ['Ot örtüklü dam evin arxasındakı çəmənliyə qarışır. Ön tərəfdə geniş pəncərələr uzaq zirvələri çərçivələyir.', 'Травяная крыша сливается с лугом за домом. Спереди широкие окна обрамляют дальние вершины.', 'A planted roof merges with the meadow behind the house. Wide windows at the front frame the distant peaks.'],
    alt: ['Alp vadisinin yuxarısında alçaq daş villa', 'Низкая каменная вилла над альпийской долиной', 'Low stone villa above an Alpine valley']
  },
  {
    slug: 'eden-ridge-retreat', name: 'Eden Ridge Retreat', destination: 'gabala-highlands', type: 'mountain',
    price: 590, guests: 4, beds: 2, baths: 2, area: 190, featured: false, secluded: true, architectural: false, availabilitySeed: 31, image: 'mountain-4',
    amenities: ['fireplace', 'terrace', 'garden'], editorial: ['editorial-4', 'editorial-3'],
    description: ['Meşəli yamacda yerləşən bu yığcam sidr evi uzun həftəsonları üçün sakit bir məkan kimi düşünülüb.', 'Компактный кедровый дом на лесном склоне задуман как тихое место для длинных выходных.', 'This compact cedar retreat sits above a wooded ridge and is designed for quiet long weekends.'],
    story: ['Pilləli bağ yağış suyunu yamacda saxlayır. Uzun daxili oturacaq isə ağacların arasındakı mənzərəyə baxır.', 'Террасный сад удерживает дождевую воду на склоне. Длинная скамья внутри обращена к просвету между деревьями.', 'A terraced garden catches rain on the slope. Inside, a long window seat looks through gaps in the trees.'],
    alt: ['Meşəli yamacda sidr ağacından ev', 'Кедровый дом на лесистом склоне', 'Cedar residence on a wooded slope']
  },
  {
    slug: 'ivory-cove-estate', name: 'Ivory Cove Estate', destination: 'mediterranean-escapes', type: 'coastal',
    price: 1420, guests: 12, beds: 6, baths: 5, area: 510, featured: false, secluded: true, architectural: false, availabilitySeed: 36, image: 'coast-6',
    amenities: ['pool', 'sea', 'dining', 'garden'], editorial: ['editorial-2', 'editorial-3'],
    description: ['Geniş sütunlu eyvan dəniz körfəzinə baxır. Aşağı terraslarda zeytun ağacları bitir.', 'Широкая колоннада обращена к бухте. На нижних террасах растут оливы.', 'A deep sandstone colonnade overlooks a rocky cove and a series of olive terraces.'],
    story: ['Yataq otaqları daxili bağın ətrafında yerləşir. Açıq yemək sahəsi isə qonaqları dənizə baxan ümumi terrasa çıxarır.', 'Спальни расположены вокруг внутреннего сада. Общая столовая выходит на террасу с видом на море.', 'Bedrooms gather around an inner garden, while the communal dining terrace looks straight out to sea.'],
    alt: ['Daş sütunlu villa və zeytunlu sahil yamacı', 'Вилла с каменной колоннадой над оливковой бухтой', 'Stone colonnade and olive terraces above a cove']
  },
  {
    slug: 'serene-mountain-house', name: 'Serene Mountain House', destination: 'alpine-sanctuaries', type: 'mountain',
    price: 740, guests: 6, beds: 3, baths: 3, area: 260, featured: false, secluded: true, architectural: false, availabilitySeed: 40, image: 'mountain-5',
    amenities: ['sauna', 'fireplace', 'terrace'], editorial: ['editorial-4', 'editorial-5'],
    description: ['Tünd ağac və daşdan tikilmiş evin hündür şüşə fasadı Alp zirvələrinə baxır.', 'Высокое остекление дома из тёмного дерева и камня развёрнуто к альпийским вершинам.', 'Weathered timber and stone give way to a tall glazed gable facing the Alpine peaks.'],
    story: ['Damın altında iki səviyyəli ümumi otaq var. Aşağıdakı kiçik sauna günün sonunda sakit bir yer yaradır.', 'Под скатной крышей устроена двухуровневая общая комната. Небольшая сауна внизу завершает день.', 'A double-height gathering room sits under the gabled roof. A small sauna downstairs offers a quiet end to the day.'],
    alt: ['Hündür şüşəli tünd taxta dağ evi', 'Тёмный деревянный дом с высоким остеклением в горах', 'Dark timber mountain house with a glazed gable']
  },
  {
    slug: 'horizon-glass-villa', name: 'Horizon Glass Villa', destination: 'caspian-retreats', type: 'coastal',
    price: 940, guests: 8, beds: 4, baths: 3, area: 340, featured: false, secluded: false, architectural: true, availabilitySeed: 45, image: 'coast-5',
    amenities: ['pool', 'sea', 'stepfree', 'terrace'], editorial: ['editorial-1', 'editorial-6'],
    description: ['Şüşə fasad Xəzərin rəngini günün müxtəlif saatlarında yaşayış sahəsinə gətirir.', 'Стеклянный фасад передаёт в интерьер оттенки Каспия, которые меняются в течение дня.', 'A glazed pavilion brings the changing colour of the Caspian into the living spaces.'],
    story: ['Yataq otaqları daş hissədə yerləşir. Şüşəli qonaq otağı isə terrasla birləşərək üfüqü açıq saxlayır.', 'Спальни размещены в каменном объёме. Остеклённая гостиная соединена с террасой и открыта горизонту.', 'Bedrooms occupy the stone wing. The glazed living room joins the terrace and keeps the horizon in view.'],
    alt: ['Qayalı yarımadada şüşəli villa', 'Остеклённая вилла над скалистым мысом', 'Glazed villa above a rocky headland']
  },
  {
    slug: 'the-olive-residence', name: 'The Olive Residence', destination: 'shamakhi-landscapes', type: 'mountain',
    price: 640, guests: 5, beds: 3, baths: 2, area: 230, featured: false, secluded: false, architectural: false, availabilitySeed: 49, image: 'mountain-6',
    amenities: ['garden', 'dining', 'fireplace', 'stepfree'], editorial: ['editorial-2', 'editorial-5'],
    description: ['Şamaxı təpələrində əhəng suvaqlı ev günorta kölgəsini bağdakı ağaclardan alır.', 'Оштукатуренный известью дом на холмах Шемахи в полдень укрыт тенью садовых деревьев.', 'A lime-plastered house in the Shamakhi foothills borrows its midday shade from the garden trees.'],
    story: ['Bir mərtəbədə yerləşən otaqlar mətbəx və həyət arasında rahat keçid yaradır. İsti suvaq və ağac qışda kamin işığını əks etdirir.', 'Одноэтажная планировка связывает кухню и двор. Зимой тёплая штукатурка и дерево отражают свет камина.', 'A single-level plan links the kitchen to the courtyard. In winter, warm plaster and timber reflect the fireplace light.'],
    alt: ['Ağac kölgəli açıq rəngli dağətəyi villa', 'Светлый дом в предгорьях в тени деревьев', 'Pale foothill residence in the shade of trees']
  }
];
