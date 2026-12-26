import styled from 'styled-components'

export const List = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 24px 48px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    gap: 16px 24px;
  }
`

export const Option = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  cursor: pointer;

  input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  input:focus-visible + span {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 18px;
  }
`

export const Checkbox = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border: 1px solid
    ${({ theme, $checked }) => ($checked ? theme.colors.primary : theme.colors.black)};
  border-radius: 5px;
  background-color: ${({ theme, $checked }) => ($checked ? theme.colors.primary : 'transparent')};
  color: ${({ theme }) => theme.colors.white};
  transition: background-color 0.2s;
`
