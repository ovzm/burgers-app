import styled from 'styled-components'

export const Container = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
`

export const Label = styled.span`
  font-size: 20px;
`

export const Trigger = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 230px;
  padding: 10px 16px;
  border: 1px solid ${({ theme }) => theme.colors.black};
  border-radius: 10px;
  font-size: 18px;

  svg {
    transform: rotate(${({ $open }) => ($open ? '180deg' : '0')});
    transition: transform 0.2s;
  }
`

export const Options = styled.ul`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 10;
  width: 230px;
  overflow: hidden;
  border-radius: 10px;
  background-color: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.card};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    left: 0;
    right: auto;
  }
`

export const Option = styled.li`
  padding: 12px 16px;
  color: ${({ theme, $selected }) => ($selected ? theme.colors.primary : theme.colors.black)};
  font-size: 18px;
  cursor: pointer;

  &:hover {
    background-color: rgba(0, 0, 0, 0.1);
  }
`
