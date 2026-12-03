import type { Translation } from './i18n.ts';

export interface Story {
  slug: string;
  title: Translation;
  summary: Translation;
  paragraphs: Translation[];
  image: string;
  alt: Translation;
}

export const destinations: Story[] = [
  {
    slug: 'baku-coast', title: ['Bakı sahili', 'Побережье Баку', 'Baku Coast'], image: 'landscape-1',
    alt: ['Abşeronun üzərində açıq səma və alçaq sahil bitkiləri', 'Открытое небо и низкая растительность Апшерона', 'Wide skies and low coastal vegetation on the Absheron Peninsula'],
    summary: ['Abşeronun açıq üfüqləri, duzlu havası və açıq rəngli daşı.', 'Открытый горизонт, солёный воздух и светлый камень Апшерона.', 'Wide horizons, salt air and the pale stone of the Absheron Peninsula.'],
    paragraphs: [
      ['Bakıdan şimala doğru Abşeronun sahil xətti alçaq qayalıqlar və qumlu sahillər arasında dəyişir. Burada külək və işıq gün ərzində Xəzərin rəngini dəfələrlə dəyişir.', 'К северу от Баку низкие скалы Апшерона перемежаются песчаными пляжами. Ветер и свет меняют цвет Каспия несколько раз за день.', 'North of Baku, low rock shelves give way to sandy stretches. Wind and the angle of light can change the colour of the Caspian several times in an afternoon.'],
      ['Bu istiqamətdəki konsept villalar açıq mənzərəni küləkdən qorunan həyətlə birləşdirir. Açıq daş, dərin pəncərələr və taxta jalüzlər sahilin iqliminə uyğun seçimlərdir.', 'Виллы этого направления соединяют открытый вид с дворами, укрытыми от ветра. Светлый камень, глубокие проёмы и деревянные жалюзи отвечают местному климату.', 'The villa concepts pair open views with sheltered courtyards. Pale stone, recessed windows and timber screens respond to the coastal climate.']
    ]
  },
  {
    slug: 'caspian-retreats', title: ['Xəzər sahili', 'Берег Каспия', 'Caspian Retreats'], image: 'landscape-2',
    alt: ['Axşam işığında Xəzər sahili və qamışlar', 'Камыши на берегу Каспия в сумерках', 'Reeds and dunes beside the Caspian at dusk'],
    summary: ['Qum təpələri, sakit çimərliklər və günün sonunda gümüşü su.', 'Дюны, тихие пляжи и серебристая вода к вечеру.', 'Low dunes, quiet beaches and silver water at the end of the day.'],
    paragraphs: [
      ['Xəzər ətrafında mənzərənin ölçüsünü dəniz müəyyən edir. Sakin havada su ilə səmanın sərhədi itir və diqqət sahildəki xırda detallara yönəlir.', 'На Каспии масштаб пейзажа определяет вода. В безветрие горизонт растворяется, и внимание переходит к мелким деталям берега.', 'The water sets the scale on the Caspian. On still days the horizon nearly disappears, drawing attention to reeds, sand and other small details.'],
      ['Buradakı evlər geniş və alçaq həcmlərdən ibarətdir. Axşam işığını tutan şüşə fasadlar və kölgəli eyvanlar suya fərqli nöqtələrdən baxmağa imkan verir.', 'Дома остаются широкими и низкими. Стекло, улавливающее вечерний свет, и затенённые веранды дают разные точки обзора.', 'The houses are broad and low. Glass that gathers the evening light and verandas that hold the shade offer different ways of looking towards the water.']
    ]
  },
  {
    slug: 'gabala-highlands', title: ['Qəbələ dağları', 'Высокогорье Габалы', 'Gabala Highlands'], image: 'landscape-3',
    alt: ['Qəbələdə çəmənlik, meşə və yaşıl dağlar', 'Луг, лес и зелёные горы Габалы', 'Meadow, forest and green mountain slopes in Gabala'],
    summary: ['Böyük Qafqazın ətəyində meşələr, çəmənliklər və sərin səhərlər.', 'Леса, луга и прохладные утра у подножия Большого Кавказа.', 'Woodland, meadows and cool mornings in the foothills of the Greater Caucasus.'],
    paragraphs: [
      ['Qəbələ ətrafında meşə ilə açıq çəmənliklər növbələşir. Bulud kölgələri dağ yamaclarında hərəkət etdikcə mənzərənin dərinliyi daha aydın görünür.', 'Леса в окрестностях Габалы чередуются с открытыми лугами. Тени облаков подчёркивают глубину горных склонов.', 'Woodland alternates with open meadow around Gabala. The shadows of passing clouds bring out the depth of the hillsides.'],
      ['Taxta evlər burada meşənin rəngini və toxumasını davam etdirir. Dərin eyvanlar bahar yağışı zamanı da açıq havada oturmağa şərait yaradır.', 'Деревянные дома подхватывают цвет и фактуру леса. На глубоких верандах можно сидеть под открытым небом даже во время весеннего дождя.', 'Timber buildings take their colour and texture from the forest. Deep verandas make it possible to stay outdoors during a passing spring shower.']
    ]
  },
  {
    slug: 'shamakhi-landscapes', title: ['Şamaxı mənzərələri', 'Пейзажи Шемахи', 'Shamakhi Landscapes'], image: 'landscape-4',
    alt: ['Şamaxının günəşli dalğalı təpələri', 'Залитые солнцем холмы Шемахи', 'Sunlit rolling hills of Shamakhi'],
    summary: ['Dalğalı təpələr, uzun baxış xətləri və təbii daş palitrası.', 'Пологие холмы, дальние виды и палитра природного камня.', 'Rolling hills, long views and the colours of natural stone.'],
    paragraphs: [
      ['Şamaxının təpələri günün müxtəlif saatlarında yumşaq və ya kəskin görünür. Səhər işığı yamacların üzərindəki nazik relyefi üzə çıxarır.', 'Холмы Шемахи выглядят то мягкими, то резкими в зависимости от света. Утреннее солнце проявляет тонкий рельеф склонов.', 'Shamakhi’s hills can seem gentle or dramatic depending on the light. Early sun picks out the fine contours of the slopes.'],
      ['Konsept evlər aşağıda, relyefi izləyərək yerləşdirilib. Daxili həyətlər geniş mənzərəyə baxan ümumi otaqları küləkdən qoruyur.', 'Концептуальные дома посажены низко и следуют рельефу. Дворы укрывают от ветра общие комнаты с широкими видами.', 'The concept houses sit low and follow the land. Courtyards shelter their shared rooms while preserving a long view.']
    ]
  },
  {
    slug: 'mediterranean-escapes', title: ['Aralıq dənizi', 'Средиземноморье', 'Mediterranean Escapes'], image: 'landscape-5',
    alt: ['Əhəngdaşı qayaları və şam ağacları arasında körfəz', 'Бухта между известняковыми скалами и соснами', 'Mediterranean cove between limestone cliffs and pines'],
    summary: ['Əhəngdaşı qayaları, kölgəli terraslar və firuzəyi körfəzlər.', 'Известняковые скалы, тенистые террасы и бирюзовые бухты.', 'Limestone cliffs, shaded terraces and turquoise coves.'],
    paragraphs: [
      ['Aralıq dənizi sahilinin bu konsepti şam ağacları ilə örtülən qayalı körfəzlərdən ilham alır. Açıq daş günortanın iti işığını əks etdirir.', 'Собирательный образ этого побережья вдохновлён скалистыми бухтами среди сосен. Светлый камень отражает резкое полуденное солнце.', 'This regional concept is inspired by rocky Mediterranean inlets bordered by pines. Pale stone reflects the sharp midday sun.'],
      ['Açıq havada yaşamaq üçün kölgənin harada düşəcəyini bilmək vacibdir. Sütunlu eyvanlar və alçaq divarlar günün hər saatı üçün fərqli bir oturma yeri yaradır.', 'Жизнь под открытым небом зависит от того, куда падает тень. Колоннады и низкие стены дают разные места для отдыха в течение дня.', 'The shade matters as much as the view. Deep colonnades and low walls give the terraces a different place to sit at each hour.']
    ]
  },
  {
    slug: 'alpine-sanctuaries', title: ['Alp dağları', 'Альпийские долины', 'Alpine Sanctuaries'], image: 'landscape-6',
    alt: ['Dumanlı Alp vadisi və sıldırım zirvələr', 'Альпийская долина в тумане и крутые вершины', 'Misty Alpine valley and steep peaks'],
    summary: ['Yüksək vadilər, iynəyarpaqlı meşələr və aydın dağ havası.', 'Высокие долины, хвойные леса и прозрачный горный воздух.', 'High valleys, conifer woods and clear mountain air.'],
    paragraphs: [
      ['Alp vadilərində gün işığının müddəti yamacın istiqamətindən asılıdır. Səhər dumanı çəkildikdən sonra qayalı zirvələr tədricən görünür.', 'Продолжительность дня в альпийских долинах зависит от ориентации склона. После утреннего тумана постепенно открываются каменные вершины.', 'The orientation of a slope determines how long daylight reaches an Alpine valley. Rocky peaks emerge gradually as the morning mist lifts.'],
      ['Bu istiqamətdəki evlər qalın daş, taxta və geniş pəncərə ilə modelləşdirilib. Kiçik isti otaqlar böyük, mənzərəyə açılan yaşayış sahəsinin ətrafında yerləşir.', 'Дома задуманы из массивного камня и дерева, с широкими окнами. Небольшие тёплые комнаты окружают открытые к пейзажу зоны.', 'These concepts use substantial stone, timber and generous glazing. Small warm rooms surround the larger spaces turned towards the view.']
    ]
  }
];

export const articles: Story[] = [
  {
    slug: 'designing-with-natural-light', title: ['Təbii işıqla layihələndirmə', 'Проектирование естественным светом', 'Designing with natural light'], image: 'editorial-1',
    alt: ['Dənizə baxan işıqlı otaqda yumşaq divan', 'Светлая гостиная с мягким диваном и видом на море', 'Daylit living room with a soft sofa and sea view'],
    summary: ['Pəncərənin yeri otağın gün ərzində necə istifadə olunmasına təsir edir.', 'Положение окна влияет на то, как комнатой пользуются в течение дня.', 'The position of a window changes how a room can be used throughout the day.'],
    paragraphs: [
      ['Gündəlik məkanların işığı səhərdən axşama qədər dəyişir. Şərqə baxan pəncərə səhər masanı işıqlandırır, qərbə baxan pəncərə isə günün sonunda divarların rəngini isidir.', 'Свет в жилых комнатах меняется от утра к вечеру. Восточное окно освещает стол за завтраком, а западное согревает оттенок стен к концу дня.', 'Living rooms change from dawn to dusk. An eastern window lights the breakfast table. A western opening warms the walls at the end of the day.'],
      ['Dərin divar içində açılan pəncərə işığı çərçivələyir və yayda qızmanı azaldır. Alçaq açılış oturarkən mənzərəni qoruyur, hündür açılış isə işığı otağın dərinliyinə aparır.', 'Окно в толстой стене обрамляет свет и уменьшает перегрев летом. Низкий проём сохраняет вид сидящему человеку, высокий направляет свет глубже.', 'A window set deep in a wall frames the light and can reduce summer heat. A low sill keeps the view at seated height, while a high opening carries light further inside.'],
      ['Layihənin əvvəlində kölgənin yolunu çəkmək otağın ölçüsünü seçmək qədər vacibdir. Yaxşı işıq planı insanın nə vaxt harada oxuyacağını, yemək yeyəcəyini və dincələcəyini nəzərə alır.', 'На ранних эскизах движение тени столь же важно, как размеры комнаты. Хороший световой план учитывает, когда и где будут читать, обедать и отдыхать.', 'Tracing the path of the shade early is as important as choosing the room dimensions. A good daylight plan considers when and where people will read, eat and rest.']
    ]
  },
  {
    slug: 'the-art-of-coastal-living', title: ['Sahildə yaşamaq sənəti', 'Искусство жить у моря', 'The art of coastal living'], image: 'editorial-2',
    alt: ['Dənizə baxan kölgəli terrasda səhər yeməyi masası', 'Стол для завтрака на тенистой террасе у моря', 'Breakfast table in the shade overlooking the sea'],
    summary: ['Külək, duz və kölgə sahil evinin gündəlik ritmini müəyyən edir.', 'Ветер, соль и тень задают ритм жизни в прибрежном доме.', 'Wind, salt and shade set the daily rhythm of a coastal house.'],
    paragraphs: [
      ['Sahildə geniş mənzərə ilə yanaşı küləksiz bir künc də lazımdır. Terrasın bir kənarında alçaq divar və ya dərin eyvan axşam yeməyini küləkdən qoruya bilər.', 'На побережье наряду с широким видом нужен уголок без ветра. Низкая стена или глубокая веранда позволяют ужинать на воздухе в ветреный вечер.', 'A coastal terrace needs a corner sheltered from the wind as well as a clear view. A low wall or deep veranda can keep dinner outdoors on a breezy evening.'],
      ['Duzlu hava materiallarda tədricən iz buraxır. Daş, təbii ağac və metalı seçərkən onların təmizlənməsini, təmirini və zamanla necə görünəcəyini düşünmək vacibdir.', 'Солёный воздух постепенно оставляет следы. При выборе камня, дерева и металла стоит учитывать уход, ремонт и то, как материалы будут стареть.', 'Salt air leaves a gradual mark. Selecting stone, timber and metal includes thinking about how they will weather, how to clean them and where repair is practical.'],
      ['Yaxşı sahil evi müxtəlif hava şəraitində istifadə olunur. Qapalı oturacaq, kölgəli masa və suya açılan pilləkən bir evdə fərqli fəsillərə yer açır.', 'Продуманный дом у моря остаётся удобным в разную погоду. Закрытая скамья, тенистый стол и ступени к воде дают место каждому сезону.', 'A considered coastal home accommodates different weather. A sheltered seat, a shaded table and steps towards the water give different seasons a place in the same house.']
    ]
  },
  {
    slug: 'architecture-and-silence', title: ['Memarlıq və sükut', 'Архитектура и тишина', 'Architecture and silence'], image: 'editorial-3',
    alt: ['Günəş işığı düşən daş tağlar', 'Каменные арки в полосе солнечного света', 'Stone arches caught by a strip of sunlight'],
    summary: ['Ardıcıl keçidlər, yumşaq səslər və diqqəti yayındırmayan detallar.', 'Ритм переходов, мягкая акустика и спокойные детали.', 'A study in thresholds, soft acoustics and restrained detail.'],
    paragraphs: [
      ['Evə girişdə mənzərəni dərhal göstərmək əvəzinə onu pillə-pillə açmaq olar. Alçaq girişdən sonra hündür otaq genişlik hissini daha aydın yaradır.', 'Вид можно раскрывать постепенно. После низкого входа высокая комната сильнее передаёт ощущение простора.', 'A view can arrive in stages. After a low entrance, a taller room gives a clearer sense of space.'],
      ['Sakit səslənən otaqda sərt səthlərin yanında parça, ağac və teksturalı suvaq da yer alır. Bu materiallar söhbətin əks-sədasını yumşaldır və otağın akustikasını rahatlaşdırır.', 'Мягкая акустика зависит от сочетания твёрдых поверхностей с тканью, деревом и фактурной штукатуркой. Они смягчают отражение голоса и делают беседу комфортнее.', 'Quiet acoustics depend on balancing hard surfaces with fabric, timber and textured plaster. Together they soften the reflections of a voice and make conversation easier.'],
      ['Yaxşı detallar gündəlik vərdişləri asanlaşdırır. Açar üçün oyuq, pəncərə yanında oturacaq və yumşaq qapı tutacağı evdə sadə, təkrarlanan rahatlıq yaradır.', 'Удачные детали облегчают привычные действия. Ниша для ключей, сиденье у окна и удобная дверная ручка создают повседневный комфорт.', 'Good details make familiar actions easier. A recess for keys, somewhere to sit by the window and a comfortable door handle quietly improve each day.']
    ]
  },
  {
    slug: 'contemporary-retreats-in-nature', title: ['Təbiətdə müasir sığınacaqlar', 'Современные дома среди природы', 'Contemporary retreats in nature'], image: 'editorial-4',
    alt: ['Meşəyə baxan sidr üzlüklü yaşayış otağı', 'Гостиная из кедра с видом на лес', 'Cedar-lined living room overlooking woodland'],
    summary: ['Evin meşə və çəmənliklə münasibəti ilk cizgidən başlayır.', 'Связь дома с лесом и лугом начинается с первого эскиза.', 'A house’s relationship with the forest and meadow begins with the first sketch.'],
    paragraphs: [
      ['Tikinti sahəsində bir müddət dayanmaq plan üçün ən yaxşı başlanğıcdır. Ağacların kölgəsi, yağışın axdığı istiqamət və torpağın sərtliyi evin yerini təyin edir.', 'План начинается с наблюдения за участком. Тень деревьев, направление дождевой воды и плотность грунта помогают выбрать место для дома.', 'A good plan begins with time spent on the site. The shade of the trees, the path of the rain and the condition of the ground help locate the house.'],
      ['Alçaq və yığcam plan ətrafdakı bitkilərə daha çox yer ayırır. Otaqları birləşdirən eyvan isə hava dəyişəndə də açıq səmaya çıxış verir.', 'Низкий компактный план сохраняет больше места для растительности. Веранда между комнатами позволяет выходить на воздух и в переменчивую погоду.', 'A compact, low plan leaves more room for existing plants. A veranda connecting rooms makes going outside possible in changing weather.'],
      ['Mənzərəni bir neçə nöqtədən görmək onun fərqli tərəflərini ortaya çıxarır. Kiçik bir pəncərə bəzən bütün yamacı deyil, hər mövsüm rəngi dəyişən bir ağacı göstərir.', 'Разные точки обзора раскрывают характер ландшафта. Небольшое окно может показать одно дерево, которое меняет цвет каждый сезон.', 'A landscape reveals itself from more than one viewpoint. A small window might frame a single tree whose colour changes with the seasons.']
    ]
  },
  {
    slug: 'materials-that-define-timeless-spaces', title: ['Zamana tab gətirən materiallar', 'Материалы, которые выдерживают время', 'Materials that stand the test of time'], image: 'editorial-5',
    alt: ['Pilləkən boyunca birləşən daş, palıd və bürünc', 'Камень, дуб и бронза в деталях лестницы', 'Stone, oak and bronze meeting beside a stair'],
    summary: ['Daş, ağac və metal gözəl köhnələndə ev daha canlı görünür.', 'Когда камень, дерево и металл красиво стареют, дом становится выразительнее.', 'A home can gain character as stone, timber and metal show their age.'],
    paragraphs: [
      ['Təbii daşın rəngi və məsamələri işığa görə dəyişir. Onu yumşaq suvaqla birləşdirdikdə sərt səthlər daha isti görünür.', 'Цвет и поры природного камня по-разному читаются при разном свете. Рядом с мягкой штукатуркой твёрдая поверхность выглядит теплее.', 'The colour and pores of natural stone read differently as the light changes. Pairing it with soft plaster can make a hard surface feel warmer.'],
      ['Yağlanmış ağacla tez-tez təmasda olan hissələri sonradan yeniləmək mümkündür. Metal tutacaqların parlaqlığı isə illər ərzində əllərin toxunduğu yerləri göstərir.', 'Промасленное дерево на участках частого контакта можно обновить. Блеск металлических ручек со временем показывает, где к ним чаще прикасаются.', 'Oiled timber can be refreshed where hands and feet wear its surface. A metal handle gradually polishes where people touch it.'],
      ['Material seçərkən düzgün bərkitmə və təmir imkanı görünüş qədər əhəmiyyətlidir. Boşalan detalı bütün səthi sökmədən dəyişmək gələcəkdə böyük fərq yaradır.', 'При выборе материала крепление и ремонтопригодность столь же важны, как внешний вид. Возможность заменить деталь без демонтажа всей поверхности экономит работу.', 'Fixings and repair matter as much as appearance. Being able to replace a loose detail without removing a whole surface can save significant work over the life of a house.']
    ]
  },
  {
    slug: 'the-future-of-refined-hospitality', title: ['Zərif qonaqpərvərliyin gələcəyi', 'Будущее продуманного гостеприимства', 'The future of refined hospitality'], image: 'editorial-6',
    alt: ['Bağ və hovuza açılan sakit memarlıq pavilyonu', 'Тихий павильон, открытый к саду и бассейну', 'Quiet pavilion opening to a garden and pool'],
    summary: ['Rahat gəliş, aydın məlumat və şəxsi məkan yaxşı qonaqpərvərliyin əsaslarıdır.', 'Удобный приезд, ясная информация и личное пространство лежат в основе гостеприимства.', 'A comfortable arrival, clear information and a sense of privacy underpin good hospitality.'],
    paragraphs: [
      ['Qonaq üçün ilk vacib an giriş yolunu tapmaqdır. Yaxşı işıqlandırma, aydın keçid və çanta üçün yer səyahətdən sonra məkanı anlamağı asanlaşdırır.', 'Первое важное действие гостя — найти вход. Хорошее освещение, понятный проход и место для сумки помогают освоиться после дороги.', 'A guest’s first task is finding the entrance. Good lighting, an obvious route and a place to put a bag make it easier to settle after a journey.'],
      ['Şəxsi məkanın hüdudları aydın olduqda birlikdə dincəlmək də rahatlaşır. Yataq otağına gedən yol qonaq otağından təcrid oluna bilər, həyət isə hər kəs üçün açıq qala bilər.', 'Ясные границы личного пространства помогают отдыхать вместе. Путь к спальне может обходить гостиную, а двор оставаться общим.', 'Clear boundaries around private space make it easier to relax together. A bedroom route can bypass the living room while the courtyard remains shared.'],
      ['Qonaqpərvərliyin rəqəmsal tərəfi də sadə və dürüst olmalıdır. Qiymətlər, əlçatanlıq və məkanın xüsusiyyətləri aydın təqdim edildikdə qonaqlar öz seçimlərini rahatlıqla edə bilirlər.', 'Цифровая сторона гостеприимства тоже требует ясности. Понятные цены, доступность и описание пространства оставляют гостям свободу выбора.', 'The digital side of hospitality deserves the same clarity. When prices, access and room details are plain, guests have the information to make their own choices.']
    ]
  }
];

export const experiences: Pick<Story, 'title' | 'summary' | 'image' | 'alt'>[] = [
  { title: ['Sahil səhərləri', 'Утро у моря', 'Coastal mornings'], summary: ['Kölgəli terrasda səhər yeməyi və su kənarında sakit gəzinti.', 'Завтрак на тенистой террасе и неспешная прогулка у воды.', 'Breakfast in the shade and a slow walk along the water.'], image: 'editorial-2', alt: articles[1].alt },
  { title: ['Açıq havada şam yeməyi', 'Ужин на воздухе', 'Private dining'], summary: ['Uzun masa, təbii materiallar və axşam işığı üçün düşünülmüş açıq məkan.', 'Длинный стол, природные материалы и пространство для вечернего света.', 'A long table, natural materials and a terrace designed for evening light.'], image: 'coast-6', alt: destinations[4].alt },
  { title: ['Sakit istirahət', 'Тихий отдых', 'Wellness'], summary: ['Hovuz kənarında sakitlik, kölgə və suyun hərəkəti.', 'Тишина, тень и движение воды у бассейна.', 'Shade, quiet and the movement of water by the pool.'], image: 'editorial-6', alt: articles[5].alt },
  { title: ['Memarlığı kəşf etmək', 'Открывая архитектуру', 'Architectural discovery'], summary: ['Daş, işıq və ölçü hissini aydın göstərən məkanlar.', 'Пространства, в которых особенно заметны камень, свет и масштаб.', 'Spaces that draw attention to stone, light and scale.'], image: 'editorial-3', alt: articles[2].alt },
  { title: ['Dağların sükutu', 'Горная тишина', 'Mountain serenity'], summary: ['Ağacların səsinə və yamaclarda dəyişən işığa açılan evlər.', 'Дома, открытые шуму деревьев и меняющемуся свету на склонах.', 'Homes open to the sound of trees and changing light on the slopes.'], image: 'landscape-3', alt: destinations[2].alt },
  { title: ['Günbatımı', 'Закат', 'Sunset retreats'], summary: ['İşığın üzünü dəyişdirdiyi vaxt hovuza və üfüqə baxan terraslar.', 'Террасы над водой в час, когда свет меняется.', 'Terraces facing water and horizon as the light turns.'], image: 'coast-2', alt: destinations[1].alt }
];
