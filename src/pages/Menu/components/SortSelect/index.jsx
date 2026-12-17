import { useEffect, useRef, useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import { Container, Label, Trigger, Options, Option } from './style'

const sortOptions = [
  { value: 'popular', label: 'Mais procurados' },
  { value: 'promotions', label: 'Promoções' },
  { value: 'price-asc', label: 'Preço crescente' },
  { value: 'price-desc', label: 'Preço decrescente' },
]

export default function SortSelect({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)
  const current = sortOptions.find((option) => option.value === value) ?? sortOptions[0]

  useEffect(() => {
    function handleClickOutside(event) {
      if (!containerRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function select(optionValue) {
    onChange(optionValue)
    setOpen(false)
  }

  return (
    <Container ref={containerRef}>
      <Label>Ordenar:</Label>

      <Trigger
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        $open={open}
      >
        {current.label}
        <FiChevronDown />
      </Trigger>

      {open && (
        <Options role="listbox">
          {sortOptions.map((option) => (
            <Option
              key={option.value}
              role="option"
              aria-selected={option.value === current.value}
              $selected={option.value === current.value}
              onClick={() => select(option.value)}
            >
              {option.label}
            </Option>
          ))}
        </Options>
      )}
    </Container>
  )
}
