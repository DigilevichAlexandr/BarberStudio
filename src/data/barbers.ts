export interface Barber {
  id: string
  name: string
  role: string
  experience: string
  specialty: string
  image: string
}

export const barbers: Barber[] = [
  {
    id: 'alex',
    name: 'Алекс',
    role: 'Старший барбер',
    experience: 'Опыт 5+ лет',
    specialty: 'Фейды и текстурные кропы',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'max',
    name: 'Макс',
    role: 'Барбер',
    experience: 'Опыт 3+ года',
    specialty: 'Классика и укладки',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'dan',
    name: 'Дэн',
    role: 'Барбер',
    experience: 'Опыт 2+ года',
    specialty: 'Борода и фейды',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'nik',
    name: 'Ник',
    role: 'Барбер',
    experience: 'Опыт 4+ года',
    specialty: 'Современный street-style',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
  },
]
