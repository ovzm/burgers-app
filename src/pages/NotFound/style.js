import styled from 'styled-components'

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 140px 24px;
  text-align: center;

  a {
    padding: 10px 16px;
    border-radius: 20px;
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
    font-family: ${({ theme }) => theme.fonts.text};
    font-size: 18px;
  }
`

export const Code = styled.h1`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 120px;
  font-weight: 400;
  line-height: 1;
`

export const Message = styled.p`
  max-width: 420px;
  color: ${({ theme }) => theme.colors.gray};
  font-size: 22px;
`
