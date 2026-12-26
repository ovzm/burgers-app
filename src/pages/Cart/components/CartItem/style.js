import styled from 'styled-components'

export const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 16px 10px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.black};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-wrap: wrap;
    gap: 12px;
    padding: 16px 4px;
  }
`

export const Thumbnail = styled.img`
  width: 65px;
  height: 65px;
  object-fit: cover;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 56px;
    height: 56px;
  }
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

export const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-right: 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-right: 0;
    margin-left: 68px;
  }
`

export const RoundButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.fonts.text};
  font-size: 18px;
  transition: filter 0.2s;

  &:hover {
    filter: brightness(1.1);
  }
`

export const Quantity = styled.span`
  min-width: 20px;
  font-family: ${({ theme }) => theme.fonts.text};
  font-size: 20px;
  text-align: center;
`

export const RemoveButton = styled.button`
  width: 25px;
  height: 25px;

  img + img,
  &:hover img:first-child {
    display: none;
  }

  &:hover img + img {
    display: block;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-left: auto;
  }
`
