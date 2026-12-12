import { useEffect, useState } from 'react'
import { slides } from './slides'
import { Container, Slide, Content, Text, OrderButton, Image, Dots, Dot } from './style'

const INTERVAL = 6000

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((index) => (index + 1) % slides.length)
    }, INTERVAL)

    return () => clearInterval(timer)
  }, [current])

  return (
    <Container id="home">
      {slides.map((slide, index) => (
        <Slide key={slide.text} $active={index === current} aria-hidden={index !== current}>
          <Content>
            <Text>{slide.text}</Text>
            <OrderButton href="#menu">Faça seu pedido</OrderButton>
          </Content>
          <Image src={slide.image} alt="" $wide={slide.wide} />
        </Slide>
      ))}

      <Dots>
        {slides.map((slide, index) => (
          <Dot
            key={slide.text}
            $active={index === current}
            onClick={() => setCurrent(index)}
            aria-label={`Ir para o slide ${index + 1}`}
          />
        ))}
      </Dots>
    </Container>
  )
}
