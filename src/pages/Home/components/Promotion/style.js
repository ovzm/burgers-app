import styled from 'styled-components'

export const Container = styled.section`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 100px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 48px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    gap: 48px;
    padding: 64px 24px;
  }
`

export const Banner = styled.img`
  width: 460px;
  box-shadow: -10px 10px 20px rgba(0, 0, 0, 0.6);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 100%;
    max-width: 460px;
  }
`

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
  max-width: 500px;
`

export const Title = styled.h2`
  font-size: 36px;
  font-weight: 400;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 28px;
  }
`

export const Subtitle = styled.h3`
  font-size: 24px;
  font-weight: 400;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 20px;
  }
`

export const Description = styled.p`
  color: ${({ theme }) => theme.colors.gray};
  font-size: 20px;
  line-height: 1.4;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 18px;
  }
`

export const Features = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 24px;
`

export const Feature = styled.li`
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 20px;
`

export const IconBox = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: ${({ theme, $color }) =>
    $color === 'purple' ? theme.colors.purple : 'rgba(232, 145, 41, 0.8)'};

  img {
    width: 36px;
  }
`
