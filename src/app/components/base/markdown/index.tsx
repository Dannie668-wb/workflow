import type { FC } from 'react'
export const Markdown: FC<{ content?: string; className?: string }> = ({ content, className }) => (
  <div className={className} style={{ whiteSpace: 'pre-wrap' }}>{content}</div>
)
export default Markdown
