import styled from 'styled-components'

export const Container = styled.section`
  max-width: 1344px;
  margin: 0 auto;
  padding: 80px 48px 120px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 48px 24px 80px;
  }
`

export const Title = styled.h2`
  margin-bottom: 64px;
  font-size: 40px;
  font-weight: 400;
  text-align: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-bottom: 40px;
    font-size: 32px;
  }
`

export const List = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 48px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    max-width: 420px;
    margin: 0 auto;
    gap: 32px;
  }
`

export const Card = styled.li`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 40px 32px;
  border-radius: 20px;
  background-color: ${({ theme }) => theme.colors.primary};
  text-align: center;
`

export const Photo = styled.img`
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
`

export const Name = styled.h3`
  font-size: 22px;
  font-weight: 400;
`

export const Text = styled.p`
  max-width: 260px;
  font-family: ${({ theme }) => theme.fonts.text};
  font-size: 14px;
  line-height: 1.5;
`
