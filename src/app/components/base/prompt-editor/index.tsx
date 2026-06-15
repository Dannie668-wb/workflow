import type { FC } from 'react'

const PromptEditor: FC<any> = ({ value, onChange, placeholder, className }) => (
  <textarea
    className={className ?? 'w-full h-full resize-none bg-transparent p-2 text-sm outline-none'}
    value={value ?? ''}
    onChange={(e) => onChange?.(e.target.value)}
    placeholder={placeholder}
  />
)
export default PromptEditor
