import type { ReactNode } from 'react'
import { pageContainerStyles } from './PageContainer.styles'

type PageContainerProps = {
  children: ReactNode
  className?: string
}

export function PageContainer({ children, className }: PageContainerProps) {
  return (
    <div css={pageContainerStyles.root} className={className}>
      {children}
    </div>
  )
}
