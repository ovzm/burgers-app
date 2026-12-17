import styled from 'styled-components'

export const Container = styled.section`
  max-width: 1200px;
  min-height: 60vh;
  margin: 0 auto;
  padding: 64px 48px 120px;
`

export const Title = styled.h1`
  margin-bottom: 48px;
  font-size: 48px;
  font-weight: 400;
  text-align: center;
`

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 24px;
  margin-bottom: 56px;
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 56px 48px;
  justify-items: center;
`

export const Empty = styled.p`
  color: ${({ theme }) => theme.colors.gray};
  font-size: 20px;
  text-align: center;
`
