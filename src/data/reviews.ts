export interface Review {
  id: number
  name: string
  text: string
  rating: number
}

export const reviews: Review[] = [
  {
    id: 1,
    name: 'Андрей',
    text: 'Наконец-то нашёл барбера, который понял, какую стрижку я хочу. Теперь хожу только сюда.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Дмитрий',
    text: 'Отличная атмосфера, нормальные цены и реально хорошие мастера.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Влад',
    text: 'Пришёл впервые — теперь это мой постоянный барбершоп.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Кирилл',
    text: 'Чистая работа по фейду и бороде. Рекомендую Макса — делает ровно то, что нужно.',
    rating: 5,
  },
]
