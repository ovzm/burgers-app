import styled from 'styled-components'

export const Container = styled.section`
  position: relative;
  display: grid;
  min-height: calc(100vh - 140px);
  padding: 0 48px 64px;
  background-color: ${({ theme }) => theme.colors.black};
  color: ${({ theme }) => theme.colors.white};
  overflow: hidden;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    min-height: auto;
    padding: 24px 24px 72px;
  }
`

export const Slide = styled.div`
  grid-area: 1 / 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  width: 100%;
  max-width: 1344px;
  margin: 0 auto;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  visibility: ${({ $active }) => ($active ? 'visible' : 'hidden')};
  transition: opacity 0.8s ease, visibility 0.8s;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column-reverse;
    justify-content: center;
    text-align: center;
  }
`

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 48px;
  max-width: 600px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    align-items: center;
    gap: 32px;
  }
`

export const Text = styled.h1`
  font-size: 36px;
  font-weight: 400;
  line-height: 1.25;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 28px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 22px;
  }
`

export const OrderButton = styled.a`
  padding: 10px 24px;
  border-radius: 15px;
  background-color: ${({ theme }) => theme.colors.primary};
  font-size: 32px;
  transition: filter 0.2s, transform 0.2s;

  &:hover {
    filter: brightness(1.1);
    transform: translateY(-2px);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 24px;
  }
`

export const Image = styled.img`
  width: ${({ $wide }) => ($wide ? '700px' : '520px')};
  max-width: 50%;
  mask-image: ${({ $wide }) =>
    $wide ? 'none' : 'radial-gradient(closest-side, #000 80%, transparent)'};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: ${({ $wide }) => ($wide ? '560px' : '360px')};
    max-width: 100%;
  }
`

export const Dots = styled.div`
  position: absolute;
  bottom: 32px;
  left: 50%;
  display: flex;
  gap: 12px;
  transform: translateX(-50%);
`

export const Dot = styled.button`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.primary : 'rgba(255, 255, 255, 0.4)'};
  transition: background-color 0.3s;
`
