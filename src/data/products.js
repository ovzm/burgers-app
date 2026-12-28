import combo1 from '../assets/images/menu/combo-1.webp'
import combo2 from '../assets/images/menu/combo-2.webp'
import combo3 from '../assets/images/menu/combo-3.webp'
import combo4 from '../assets/images/menu/combo-4.webp'
import combo5 from '../assets/images/menu/combo-5.webp'
import combo6 from '../assets/images/menu/combo-6.webp'
import combo7 from '../assets/images/menu/combo-7.webp'
import combo8 from '../assets/images/menu/combo-8.webp'
import combo9 from '../assets/images/menu/combo-9.webp'
import potatoFries from '../assets/images/menu/potato-fries.webp'
import onionRings from '../assets/images/menu/onion-rings.webp'
import polenta from '../assets/images/menu/polenta.webp'
import soda from '../assets/images/menu/soda.webp'
import lemonSoda from '../assets/images/menu/lemon-soda.webp'
import beer from '../assets/images/menu/beer.webp'

export const categories = [
  { id: 'burgers', name: 'Hambúrgueres' },
  { id: 'sides', name: 'Acompanhamentos' },
  { id: 'drinks', name: 'Bebidas' },
]

export const products = [
  {
    id: 'brasa-prime',
    name: 'Brasa Prime',
    category: 'burgers',
    image: combo1,
    price: 49,
    sales: 320,
    summary: 'O verdadeiro hambúrguer artesanal.',
    description:
      'Dois hambúrgueres suculentos de carne 100% bovina, com 180 g no total, combinados com fatias crocantes de bacon, queijo cheddar cremoso, alface, tomate e um toque especial de maionese defumada, tudo no pão brioche dourado.',
  },
  {
    id: 'texas-melt',
    name: 'Texas Melt',
    category: 'burgers',
    image: combo2,
    price: 44.9,
    sales: 280,
    summary: 'Mais do que um lanche, uma experiência.',
    description:
      'Blend de costela de 160 g grelhado na brasa, queijo prato derretido, cebola caramelizada, picles e molho barbecue da casa no pão australiano.',
  },
  {
    id: 'smoked-ranch',
    name: 'Smoked Ranch',
    category: 'burgers',
    image: combo3,
    price: 42.9,
    oldPrice: 47.9,
    sales: 190,
    summary: 'Uma explosão de sabor a cada pedaço.',
    description:
      'Hambúrguer de 150 g defumado na lenha, queijo gouda, rúcula, tomate e molho ranch artesanal no pão brioche.',
  },
  {
    id: 'mad-grill',
    name: 'Mad Grill',
    category: 'burgers',
    image: combo4,
    price: 39.9,
    sales: 150,
    summary: 'Sabor incrível em cada mordida.',
    description:
      'Carne de 150 g com crosta de pimenta-do-reino, cheddar, jalapeños, cebola roxa e maionese picante no pão com gergelim.',
  },
  {
    id: 'brooklyn-smash',
    name: 'Brooklyn Smash',
    category: 'burgers',
    image: combo5,
    price: 36.9,
    sales: 260,
    summary: 'Tão bom que você vai querer repetir!',
    description:
      'Dois smash burgers de 80 g com bordas crocantes, queijo americano, anéis de cebola e molho especial no pão de batata.',
  },
  {
    id: 'barbecue-king',
    name: 'Barbecue King',
    category: 'burgers',
    image: combo6,
    price: 46.9,
    oldPrice: 52.9,
    sales: 210,
    summary: 'O hambúrguer que conquista no primeiro pedaço.',
    description:
      'Hambúrguer de 180 g, bacon caramelizado, cheddar, onion rings e bastante molho barbecue no pão brioche tostado na manteiga.',
  },
  {
    id: 'rustic-bacon',
    name: 'Rustic Bacon',
    category: 'burgers',
    image: combo7,
    price: 41.9,
    sales: 120,
    summary: 'Cada mordida, uma nova paixão.',
    description:
      'Carne de 160 g, muito bacon crocante, queijo coalho grelhado, alface americana e maionese de alho no pão rústico.',
  },
  {
    id: 'viking-smash',
    name: 'Viking Smash',
    category: 'burgers',
    image: combo8,
    price: 38.9,
    sales: 95,
    summary: 'O equilíbrio perfeito entre suculência e sabor.',
    description:
      'Três smash burgers de 60 g, queijo cheddar, cebola na chapa e molho de mostarda e mel no pão de brioche.',
  },
  {
    id: 'ranch-bbq',
    name: 'Ranch BBQ',
    category: 'burgers',
    image: combo9,
    price: 43.9,
    sales: 140,
    summary: 'Feito para quem ama um verdadeiro hambúrguer.',
    description:
      'Hambúrguer de 170 g, onion rings, cheddar, bacon e a combinação de molho ranch com barbecue no pão brioche.',
  },
  {
    id: 'batata-frita',
    name: 'Batata Frita',
    category: 'sides',
    image: potatoFries,
    price: 19.9,
    sales: 300,
    summary: 'Crocante por fora, macia por dentro.',
    description: 'Porção de 300 g de batatas fritas sequinhas, servida com ketchup e maionese da casa.',
  },
  {
    id: 'cebola-frita',
    name: 'Cebola Frita',
    category: 'sides',
    image: onionRings,
    price: 22.9,
    oldPrice: 26.9,
    sales: 170,
    summary: 'Anéis de cebola empanados e dourados.',
    description: 'Porção de onion rings empanados na farinha panko, acompanhados de molho barbecue.',
  },
  {
    id: 'polenta-frita',
    name: 'Polenta Frita',
    category: 'sides',
    image: polenta,
    price: 18.9,
    sales: 110,
    summary: 'Clássico gaúcho que não pode faltar.',
    description: 'Porção de polenta frita crocante com queijo parmesão ralado e um toque de alecrim.',
  },
  {
    id: 'refrigerante',
    name: 'Refrigerante',
    category: 'drinks',
    image: soda,
    price: 7.9,
    sales: 350,
    summary: 'Lata de 350 ml bem gelada.',
    description: 'Escolha entre cola, cola zero, guaraná ou limão em lata de 350 ml.',
  },
  {
    id: 'suco-de-limao',
    name: 'Suco de Limão',
    category: 'drinks',
    image: lemonSoda,
    price: 11.9,
    sales: 160,
    summary: 'Natural e refrescante.',
    description: 'Suco de limão natural de 500 ml, feito na hora, com hortelã e gelo.',
  },
  {
    id: 'cerveja',
    name: 'Cerveja',
    category: 'drinks',
    image: beer,
    price: 14.9,
    oldPrice: 17.9,
    sales: 130,
    summary: 'Chope artesanal da casa.',
    description: 'Caneca de 400 ml de chope pilsen artesanal, servido bem gelado.',
  },
]

export function getProductById(id) {
  return products.find((product) => product.id === id)
}
