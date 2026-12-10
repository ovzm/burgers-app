import logo from '../../assets/logo/logo.png'
import instagram from '../../assets/images/icons/instagram.png'
import github from '../../assets/images/icons/github.png'
import linkedin from '../../assets/images/icons/linkedin.png'
import location from '../../assets/images/icons/location.png'
import phone from '../../assets/images/icons/phone.png'
import clock from '../../assets/images/icons/clock.png'
import { Container, Content, Column, Title, Socials, InfoList, Copyright } from './style'

const socials = [
  { name: 'Instagram', icon: instagram, url: 'https://www.instagram.com/victor_zawacki/' },
  { name: 'GitHub', icon: github, url: 'https://github.com/ovzm' },
  {
    name: 'LinkedIn',
    icon: linkedin,
    url: 'https://www.linkedin.com/in/victor-zawacki-monteiro-69aa19262/',
  },
]

const currentYear = new Date().getFullYear()

const infos = [
  { icon: location, text: 'Rua Iguatemi, 123, Centro' },
  { icon: phone, text: '(51) 12345-6789' },
  { icon: clock, text: 'Segunda a Domingo: 12h - 23h' },
]

export default function Footer() {
  return (
    <Container id="contato">
      <Content>
        <Column>
          <img src={logo} alt="Burgers" width={70} />
          <p>Melhor Burguer de POA</p>
        </Column>

        <Column>
          <Title>Redes Sociais</Title>
          <Socials>
            {socials.map((social) => (
              <li key={social.name}>
                <a href={social.url} target="_blank" rel="noreferrer" aria-label={social.name}>
                  <img src={social.icon} alt="" />
                </a>
              </li>
            ))}
          </Socials>
        </Column>

        <Column>
          <Title>Horário e Endereço</Title>
          <InfoList>
            {infos.map((info) => (
              <li key={info.text}>
                <img src={info.icon} alt="" />
                <span>{info.text}</span>
              </li>
            ))}
          </InfoList>
        </Column>
      </Content>

      <Copyright>© Victor {currentYear}. Todos os direitos reservados.</Copyright>
    </Container>
  )
}
