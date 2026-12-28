import promotion from '../../../../assets/images/promotion.webp'
import medal from '../../../../assets/images/icons/medal.png'
import delivery from '../../../../assets/images/icons/delivery.png'
import { Container, Banner, Info, Title, Subtitle, Description, Features, Feature, IconBox } from './style'

const features = [
  { label: 'Produtos de Qualidade', icon: medal, color: 'primary' },
  { label: 'Entrega Rápida', icon: delivery, color: 'purple' },
]

export default function Promotion() {
  return (
    <Container>
      <Banner src={promotion} alt="Domingo com burger: opções a R$ 19,90" />

      <Info>
        <div>
          <Title>Promoção Imperdível:</Title>
          <Subtitle>Hambúrguer Gourmet por apenas R$ 19,90</Subtitle>
        </div>

        <Description>
          Descubra o sabor incomparável do nosso hambúrguer artesanal, preparado com ingredientes
          selecionados. Por apenas R$ 19,90, transforme sua refeição em uma experiência única. Mas
          corra, é por tempo limitado!
        </Description>

        <Features>
          {features.map((feature) => (
            <Feature key={feature.label}>
              <IconBox $color={feature.color}>
                <img src={feature.icon} alt="" />
              </IconBox>
              {feature.label}
            </Feature>
          ))}
        </Features>
      </Info>
    </Container>
  )
}
