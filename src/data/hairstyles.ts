export type HairstyleCategory =
  | 'all'
  | 'fade'
  | 'classic'
  | 'textured'
  | 'long'
  | 'beard'

export interface Hairstyle {
  id: number
  name: string
  category: Exclude<HairstyleCategory, 'all'>
  image: string
  description: string
  suitableFor: string
  hairLength: string
  duration: string
  price: number
}

export const categoryLabels: Record<HairstyleCategory, string> = {
  all: 'Все',
  fade: 'Фейд',
  classic: 'Классика',
  textured: 'Текстура',
  long: 'Длинные',
  beard: 'Борода',
}

export const galleryCategories: { id: HairstyleCategory; label: string }[] = [
  { id: 'all', label: 'ВСЕ' },
  { id: 'fade', label: 'ФЕЙД' },
  { id: 'classic', label: 'КЛАССИКА' },
  { id: 'textured', label: 'ТЕКСТУРА' },
  { id: 'long', label: 'ДЛИННЫЕ' },
  { id: 'beard', label: 'БОРОДА' },
]

export const hairstyles: Hairstyle[] = [
  {
    id: 1,
    name: 'Низкий фейд',
    category: 'fade',
    image:
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80',
    description:
      'Чистый низкий фейд с мягким переходом. Универсальная стрижка для ежедневного стиля.',
    suitableFor: 'Любому типу волос, офису и повседневному образу',
    hairLength: 'Короткие / средние',
    duration: '~40 минут',
    price: 40,
  },
  {
    id: 2,
    name: 'Средний фейд',
    category: 'fade',
    image:
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80',
    description:
      'Средний фейд с выразительным контрастом. Баланс между строгостью и современным edge.',
    suitableFor: 'Прямым и слегка волнистым волосам',
    hairLength: 'Короткие',
    duration: '~45 минут',
    price: 40,
  },
  {
    id: 3,
    name: 'Высокий фейд',
    category: 'fade',
    image:
      'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=800&q=80',
    description:
      'Высокий фейд с чётким силуэтом. Максимально чистый и дерзкий образ.',
    suitableFor: 'Тем, кто любит контраст и чёткие линии',
    hairLength: 'Короткие',
    duration: '~45 минут',
    price: 40,
  },
  {
    id: 4,
    name: 'Текстурный кроп',
    category: 'textured',
    image:
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80',
    description:
      'Короткая текстурированная стрижка с естественным объёмом.',
    suitableFor: 'Прямым и слегка волнистым волосам',
    hairLength: 'Короткие',
    duration: '~45 минут',
    price: 40,
  },
  {
    id: 5,
    name: 'Французский кроп',
    category: 'textured',
    image:
      'https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?auto=format&fit=crop&w=800&q=80',
    description:
      'Французский кроп с короткой чёлкой и текстурой сверху. Стильно и практично.',
    suitableFor: 'Мужчинам с овальной и квадратной формой лица',
    hairLength: 'Короткие / средние',
    duration: '~40 минут',
    price: 40,
  },
  {
    id: 6,
    name: 'Слик бэк',
    category: 'classic',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    description:
      'Классическая укладка назад с блеском и строгой формой.',
    suitableFor: 'Средней и длинной длине волос',
    hairLength: 'Средние',
    duration: '~50 минут',
    price: 50,
  },
  {
    id: 7,
    name: 'Помпадур',
    category: 'classic',
    image:
      'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80',
    description:
      'Объёмный помпадур с характером. Яркий акцент на верхнюю часть стрижки.',
    suitableFor: 'Тем, кто хочет заметный стиль',
    hairLength: 'Средние',
    duration: '~55 минут',
    price: 50,
  },
  {
    id: 8,
    name: 'Базз кат',
    category: 'classic',
    image:
      'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=800&q=80',
    description:
      'Минималистичный buzz cut. Чисто, строго и без лишнего ухода.',
    suitableFor: 'Активному ритму жизни и чёткому силуэту',
    hairLength: 'Очень короткие',
    duration: '~25 минут',
    price: 30,
  },
  {
    id: 9,
    name: 'Крю кат',
    category: 'classic',
    image:
      'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=800&q=80',
    description:
      'Классический crew cut — аккуратно, мужественно, всегда в форме.',
    suitableFor: 'Офису и повседневному стилю',
    hairLength: 'Короткие',
    duration: '~35 минут',
    price: 40,
  },
  {
    id: 10,
    name: 'Фейд бороды',
    category: 'beard',
    image:
      'https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?auto=format&fit=crop&w=800&q=80',
    description:
      'Переход от бороды к волосам с чистым фейдом. Цельный и аккуратный образ.',
    suitableFor: 'Мужчинам с бородой средней и полной длины',
    hairLength: 'Борода средней длины',
    duration: '~35 минут',
    price: 30,
  },
  {
    id: 11,
    name: 'Длинные текстурные',
    category: 'long',
    image:
      'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=800&q=80',
    description:
      'Длинные волосы с лёгкой текстурой. Свободный street-style образ.',
    suitableFor: 'Волнистым и прямым волосам средней/длинной длины',
    hairLength: 'Длинные',
    duration: '~50 минут',
    price: 50,
  },
  {
    id: 12,
    name: 'Форма бороды',
    category: 'beard',
    image:
      'https://images.unsplash.com/photo-1570158268183-d296b2892211?auto=format&fit=crop&w=800&q=80',
    description:
      'Формирование густой бороды с чёткими контурами и естественной плотностью.',
    suitableFor: 'Тем, кто растит полноценную бороду',
    hairLength: 'Полная борода',
    duration: '~30 минут',
    price: 30,
  },
]
