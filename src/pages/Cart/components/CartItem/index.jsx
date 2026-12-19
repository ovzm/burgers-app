import { useCart } from '../../../../hooks/useCart'
import { formatPrice } from '../../../../utils/formatPrice'
import trash from '../../../../assets/images/icons/trash.png'
import trashOpen from '../../../../assets/images/icons/trash-open.png'
import { Item, Thumbnail, Details, Name, Price, Controls, RoundButton, Quantity, RemoveButton } from './style'

export default function CartItem({ item }) {
  const { product, quantity } = item
  const { increase, decrease, removeItem } = useCart()

  return (
    <Item>
      <Thumbnail src={product.image} alt={product.name} />

      <Details>
        <Name>{product.name}</Name>
        <Price>{formatPrice(product.price)}</Price>
      </Details>

      <Controls>
        <RoundButton
          type="button"
          onClick={() => decrease(product.id)}
          aria-label={`Diminuir quantidade de ${product.name}`}
        >
          -
        </RoundButton>
        <Quantity>{quantity}</Quantity>
        <RoundButton
          type="button"
          onClick={() => increase(product.id)}
          aria-label={`Aumentar quantidade de ${product.name}`}
        >
          +
        </RoundButton>
      </Controls>

      <RemoveButton
        type="button"
        onClick={() => removeItem(product.id)}
        aria-label={`Remover ${product.name} do carrinho`}
      >
        <img src={trash} alt="" />
        <img src={trashOpen} alt="" />
      </RemoveButton>
    </Item>
  )
}
