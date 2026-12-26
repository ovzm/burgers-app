import styled from 'styled-components'

export const Container = styled.section`
  max-width: 1200px;
  min-height: 60vh;
  margin: 0 auto;
  padding: 64px 48px 120px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 40px 24px 80px;
  }
`

export const Title = styled.h1`
  margin-bottom: 48px;
  font-size: 48px;
  font-weight: 400;
  text-align: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-bottom: 32px;
    font-size: 36px;
  }
`

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 24px;
  margin-bottom: 56px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    align-items: flex-start;
    margin-bottom: 40px;
  }
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 56px 48px;
  justify-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
    gap: 40px 24px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`

export const Empty = styled.p`
  color: ${({ theme }) => theme.colors.gray};
  font-size: 20px;
  text-align: center;
`
