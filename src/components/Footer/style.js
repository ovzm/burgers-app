import styled from 'styled-components'

export const Container = styled.footer`
  background-color: ${({ theme }) => theme.colors.black};
  color: ${({ theme }) => theme.colors.white};
  font-family: ${({ theme }) => theme.fonts.text};
  padding-top: 32px;
`

export const Content = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 40px;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px 32px;
`

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  font-size: 15px;
`

export const Title = styled.h3`
  font-size: 24px;
  font-weight: 400;
`

export const Socials = styled.ul`
  display: flex;
  gap: 27px;

  img {
    width: 35px;
    transition: transform 0.2s;
  }

  a:hover img {
    transform: scale(1.1);
  }
`

export const InfoList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 12px;

  li {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  img {
    width: 25px;
  }
`

export const Copyright = styled.p`
  padding: 16px 24px;
  border-top: 1px solid ${({ theme }) => theme.colors.white};
  font-size: 15px;
  text-align: center;
`
