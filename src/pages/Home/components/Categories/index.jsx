import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import burger from '../../../../assets/images/hero/slide-1.webp'
import fries from '../../../../assets/images/menu/potato-fries.webp'
import lemonade from '../../../../assets/images/menu/lemon-soda.webp'
import { List, Banner, Name, Image, Arrow } from './style'

const banners = [
  { category: 'burgers', name: 'Hambúrgueres', image: burger },
  { category: 'sides', name: 'Acompanhamentos', image: fries },
  { category: 'drinks', name: 'Bebidas', image: lemonade },
]

export default function Categories() {
  return (
    <List>
      {banners.map((banner, index) => {
        const reversed = index % 2 === 1

        return (
          <li key={banner.category}>
            <Banner to={`/cardapio?categoria=${banner.category}`} $reversed={reversed}>
              <Arrow>{reversed ? <FiChevronRight /> : <FiChevronLeft />}</Arrow>
              <Name>{banner.name}</Name>
              <Image src={banner.image} alt="" />
            </Banner>
          </li>
        )
      })}
    </List>
  )
}
