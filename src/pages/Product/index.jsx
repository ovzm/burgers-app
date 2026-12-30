import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { FiCheck } from 'react-icons/fi'
import NotFound from '../NotFound'
import { getProductById } from '../../data/products'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'
import {
  Container,
  Image,
  Info,
  Name,
  Description,
  PriceBox,
  OldPrice,
  Price,
  AddButton,
} from './style'

export default function Product() {
  const { id } = useParams()
  const product = getProductById(id)
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) return

    const timer = setTimeout(() => setAdded(false), 2000)
    return () => clearTimeout(timer)
  }, [added])

  function handleAdd() {
    addItem(product.id)
    setAdded(true)
  }

  if (!product) {
    return <NotFound />
  }

  return (
    <Container>
      <Image src={product.image} alt={product.name} />

      <Info>
        <div>
          <Name>{product.name}</Name>
          <Description>{product.description}</Description>
        </div>

        <PriceBox>
          {product.oldPrice && <OldPrice>{formatPrice(product.oldPrice)}</OldPrice>}
          <Price>{formatPrice(product.price)}</Price>
          <AddButton type="button" onClick={handleAdd} $added={added}>
            {added ? (
              <>
                <FiCheck /> Adicionado
              </>
            ) : (
              'Adicionar no carrinho'
            )}
          </AddButton>
        </PriceBox>
      </Info>
    </Container>
  )
}
