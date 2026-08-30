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
    name: 'Alex',
    role: 'Senior Barber',
    experience: '5+ years experience',
    specialty: 'Fades & textured crops',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'max',
    name: 'Max',
    role: 'Barber',
    experience: '3+ years experience',
    specialty: 'Classic cuts & styling',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'dan',
    name: 'Dan',
    role: 'Barber',
    experience: '2+ years experience',
    specialty: 'Beard design & fades',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'nik',
    name: 'Nik',
    role: 'Barber',
    experience: '4+ years experience',
    specialty: 'Modern street styles',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
  },
]
