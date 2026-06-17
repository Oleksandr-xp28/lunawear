import { clsx } from 'clsx'

export default function Container({ as: Tag = 'div', className, children }) {
  return (
    <Tag className={clsx('mx-auto w-full max-w-[1200px] px-4 lg:px-0', className)}>
      {children}
    </Tag>
  )
}
