import { formatPrice } from '../../../../utils/formatPrice'
import { Item, Thumbnail, Details, Name, Price, Quantity } from './style'

export default function CartItem({ item }) {
  const { product, quantity } = item

  return (
    <Item>
      <Thumbnail src={product.image} alt={product.name} />

      <Details>
        <Name>{product.name}</Name>
        <Price>{formatPrice(product.price)}</Price>
      </Details>

      <Quantity>{quantity}x</Quantity>
    </Item>
  )
}
