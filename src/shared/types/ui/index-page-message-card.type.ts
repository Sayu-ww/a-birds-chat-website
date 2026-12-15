import type { ReactNode } from 'react'

export type IndexPageMessageCard = {
  variant: 'color:from' | 'color:to'
  size: 'sm' | 'md'
  className: string
  content: ReactNode
  maxWidth?: string
  status?: 'Sent' | 'Delivered' | 'Read'
  lastMessage?: boolean
}
