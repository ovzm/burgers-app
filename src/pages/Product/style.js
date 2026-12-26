import styled from 'styled-components'

export const Container = styled.section`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 120px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 96px 48px 120px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    gap: 40px;
    padding: 40px 24px 80px;
  }
`

export const Image = styled.img`
  width: 460px;
  height: 460px;
  border-radius: 35px;
  object-fit: cover;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 100%;
    max-width: 460px;
    height: auto;
    aspect-ratio: 1;
  }
`

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 64px;
  max-width: 430px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    gap: 40px;
    max-width: 460px;
  }
`

export const Name = styled.h1`
  margin-bottom: 32px;
  font-size: 56px;
  font-weight: 400;
  line-height: 1.1;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-bottom: 20px;
    font-size: 40px;
  }
`

export const Description = styled.p`
  color: ${({ theme }) => theme.colors.gray};
  font-size: 22px;
  line-height: 1.3;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 18px;
  }
`

export const PriceBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
`

export const OldPrice = styled.span`
  color: ${({ theme }) => theme.colors.gray};
  font-size: 20px;
  text-decoration: line-through;
`

export const Price = styled.strong`
  margin-bottom: 24px;
  font-size: 30px;
  font-weight: 400;
`

export const AddButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 200px;
  padding: 14px 24px;
  border-radius: 20px;
  background-color: ${({ theme, $added }) => ($added ? '#3a9d4f' : theme.colors.primary)};
  color: ${({ theme }) => theme.colors.white};
  font-size: 16px;
  transition: filter 0.2s, background-color 0.2s;

  &:hover {
    filter: brightness(1.1);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 100%;
  }
`

export const NotFound = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 160px 24px;
  text-align: center;

  a {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 20px;
  }
`
