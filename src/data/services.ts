export interface Service {
  id: string
  name: string
  description: string
  price: number
  duration: string
}

export const services: Service[] = [
  {
    id: 'haircut',
    name: 'Haircut',
    description: 'Мужская стрижка',
    price: 40,
    duration: '~40 мин',
  },
  {
    id: 'hair-beard',
    name: 'Hair & Beard',
    description: 'Стрижка + оформление бороды',
    price: 60,
    duration: '~60 мин',
  },
  {
    id: 'beard',
    name: 'Beard',
    description: 'Оформление бороды',
    price: 30,
    duration: '~30 мин',
  },
  {
    id: 'kids',
    name: 'Kids Haircut',
    description: 'Детская стрижка',
    price: 30,
    duration: '~30 мин',
  },
  {
    id: 'styling',
    name: 'Haircut + Styling',
    description: 'Стрижка + укладка',
    price: 50,
    duration: '~50 мин',
  },
]
