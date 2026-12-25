// Change shop details and products here.
export const shop = {
  name: 'RR Agency',
  owner: 'K. Ganeshkumar',
  whatsapp: '917010222170',
  phones: ['70102 22170', '87540 54081'],
  gpay: '87540 54081',
  address: 'Thepperumanallur Main Road, Ammachatram - 612103',
}

export const productCategories = [
  {
    name: 'Mushroom',
    description: 'Our main fresh produce',
    products: [
      { id: 'mushroom', en: 'Mushroom', unit: 'g', step: 200, image: 'mushroom.jpg' },
    ],
  },
  {
    name: 'VKA',
    description: 'VKA dairy range',
    products: [
      { id: 'vka-commercial-milk', en: 'Gold Commercial Milk', unit: 'litre', step: 1, image: 'commercial.png' },
      { id: 'vka-curd', en: 'Premium Curd', unit: 'litre', step: 1, image: 'curd.png' },
      { id: 'vka-paneer', en: 'Paneer', unit: 'g', step: 200, image: 'paneer.png' },
      { id: 'vka-butter', en: 'Butter', unit: 'g', step: 500, image: 'butter.png' },
      { id: 'vka-ghee', en: 'Ghee', unit: 'g', step: 200, image: 'ghee.png' },
    ],
  },
  {
    name: 'Tamil Pal',
    description: 'Tamil Pal dairy range',
    products: [
      { id: 'tamil-pal-milk', en: 'Standardised Milk', unit: 'litre', step: 1, image: 'standardized-milk-8438065.jpg' },
      { id: 'tamil-pal-curd', en: 'Classic Curd', unit: 'litre', step: 1, image: 'cup-curd-7991006.jpg' },
      { id: 'tamil-pal-strawberry', en: 'Strawberry Milkshake', unit: 'bottle', image: 'strawberry-milkshake-3013925.jpg' },
      { id: 'tamil-pal-khova', en: 'Paal Khova', unit: 'g', step: 500, image: 'paal-khova-7037125.jpg' },
      { id: 'tamil-pal-paneer', en: 'Paneer', unit: 'g', step: 200, image: 'paneer-6174183.jpg' },
      { id: 'tamil-pal-butter', en: 'Cooking Butter', unit: 'g', step: 500, image: 'butter-8596484.jpg' },
    ],
  },
]

export const products = productCategories.flatMap((category) => category.products)
