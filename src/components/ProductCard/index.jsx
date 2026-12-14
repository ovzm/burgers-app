import { Card, Badge, Image, Name, Summary, DetailsLink } from './style'

export default function ProductCard({ product }) {
  return (
    <Card>
      {product.oldPrice && <Badge>Promoção</Badge>}
      <Image src={product.image} alt={product.name} loading="lazy" />
      <Name>{product.name}</Name>
      <Summary>{product.summary}</Summary>
      <DetailsLink to={`/produto/${product.id}`}>Confira Já</DetailsLink>
    </Card>
  )
}
