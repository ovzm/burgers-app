import { FiCheck } from 'react-icons/fi'
import { categories } from '../../../../data/products'
import { List, Option, Checkbox } from './style'

export default function CategoryFilter({ selected, onChange }) {
  function toggle(categoryId) {
    if (selected.includes(categoryId)) {
      onChange(selected.filter((id) => id !== categoryId))
    } else {
      onChange([...selected, categoryId])
    }
  }

  return (
    <List>
      {categories.map((category) => {
        const checked = selected.includes(category.id)

        return (
          <li key={category.id}>
            <Option>
              {category.name}
              <input type="checkbox" checked={checked} onChange={() => toggle(category.id)} />
              <Checkbox $checked={checked}>{checked && <FiCheck />}</Checkbox>
            </Option>
          </li>
        )
      })}
    </List>
  )
}
