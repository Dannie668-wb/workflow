import type { FC } from 'react'

const SearchBox: FC<any> = ({ value, onChange, placeholder }) => (
  <input
    className="w-full px-3 py-2 text-sm border rounded outline-none"
    value={value ?? ''}
    onChange={e => onChange?.(e.target.value)}
    placeholder={placeholder}
  />
)
export default SearchBox
