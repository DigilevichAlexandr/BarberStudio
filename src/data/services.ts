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
    name: 'Мужская стрижка',
    description: 'Классическая или современная стрижка под ваш стиль',
    price: 40,
    duration: '~40 мин',
  },
  {
    id: 'hair-beard',
    name: 'Стрижка + борода',
    description: 'Стрижка и оформление бороды в одном визите',
    price: 60,
    duration: '~60 мин',
  },
  {
    id: 'beard',
    name: 'Оформление бороды',
    description: 'Форма, контуры и аккуратная линия бороды',
    price: 30,
    duration: '~30 мин',
  },
  {
    id: 'kids',
    name: 'Детская стрижка',
    description: 'Стрижка для детей в спокойной атмосфере',
    price: 30,
    duration: '~30 мин',
  },
  {
    id: 'styling',
    name: 'Стрижка + укладка',
    description: 'Стрижка с профессиональной укладкой',
    price: 50,
    duration: '~50 мин',
  },
]
