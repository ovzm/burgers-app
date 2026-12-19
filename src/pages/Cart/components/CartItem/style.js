import styled from 'styled-components'

export const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 16px 10px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.black};
`

export const Thumbnail = styled.img`
  width: 65px;
  height: 65px;
  object-fit: cover;
`

export const Details = styled.div`
  flex: 1;
`

export const Name = styled.h3`
  font-size: 16px;
  font-weight: 400;
`

export const Price = styled.span`
  font-family: ${({ theme }) => theme.fonts.text};
  font-size: 15px;
`

export const Quantity = styled.span`
  font-family: ${({ theme }) => theme.fonts.text};
  font-size: 20px;
`
