import person1 from '../../../../assets/images/reviews/person-1.webp'
import person2 from '../../../../assets/images/reviews/person-2.webp'
import person3 from '../../../../assets/images/reviews/person-3.webp'
import { Container, Title, List, Card, Photo, Name, Text } from './style'

const reviews = [
  {
    name: 'Lucas',
    photo: person3,
    text: 'Simplesmente o melhor hambúrguer que já comi! O pão é macio, a carne no ponto certo e os ingredientes super frescos.',
  },
  {
    name: 'Camila',
    photo: person2,
    text: 'Pedi o Texas Melt e chegou quentinho e muito rápido. Atendimento cordial do começo ao fim. Com certeza vou pedir de novo!',
  },
  {
    name: 'Ana e Pedro',
    photo: person1,
    text: 'Viemos no domingo da promoção e não nos arrependemos. Ambiente agradável, porções generosas e preço justo.',
  },
]

export default function Reviews() {
  return (
    <Container id="avaliacoes">
      <Title>Avaliações</Title>

      <List>
        {reviews.map((review) => (
          <Card key={review.name}>
            <Photo src={review.photo} alt={review.name} />
            <Name>{review.name}</Name>
            <Text>{review.text}</Text>
          </Card>
        ))}
      </List>
    </Container>
  )
}
