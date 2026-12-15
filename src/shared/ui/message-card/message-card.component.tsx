import type { SharedTypes } from '@shared'
import { SharedUi } from '@shared'
import { Utils } from '@shared/lib'
import type { Ui } from '@shared/types'
import clsx from 'clsx'

const ColorClassNames = {
  from: 'from-dark-gray-850 to-dark-gray-920 bg-gradient-to-r',
  to: 'bg-gradient-to-r from-blue-550 to-glaucous-50 right-0',
  none: '',
} as const

type Color = keyof typeof ColorClassNames

const SizeClassNames = {
  sm: {
    card: 'py-1.5 px-3',
    body: 'text-base',
    meta: 'text-xs',
  },
  md: {
    card: 'py-3 px-6',
    body: 'text-xl/7',
    meta: 'text-sm',
  },
} as const

type Size = keyof typeof SizeClassNames

type Variant = Ui.UiVariant<[['color', Color]]>

type Props = SharedTypes.Ui.PropsWithClassName<{
  variant?: Variant
  size?: Size
  maxWidth?: string
  timestampOffsetMinutes?: number
  children: React.ReactNode
  status?: 'Sent' | 'Delivered' | 'Read'
  lastMessage?: boolean
}>

type SplittedVariant = [Color]

export const MessageCard = (props: Props) => {
  const {
    className,
    variant = 'color:none',
    size = 'md',
    maxWidth,
    timestampOffsetMinutes = 0,
    status,
    children,
    lastMessage,
    ...restProps
  } = props

  const [color] = Utils.splitVariant(variant) as SplittedVariant
  return (
    <div className={clsx('relative flex w-full', variant === 'color:to' && 'justify-end', className)}>
      <div
        className={clsx(
          'rounded-2.5xl relative bottom-0 z-20 flex flex-col gap-2 transition-all duration-300 ease-out',
          ColorClassNames[color],
          SizeClassNames[size].card,
          maxWidth,
        )}
        {...restProps}
      >
        <div className={SizeClassNames[size].body}>{children}</div>

        <div
          className={clsx(
            'text-gray-450 flex items-center gap-1',
            SizeClassNames[size].meta,
            variant === 'color:to' && 'self-end',
          )}
        >
          <p>{SharedUi.Utils.generateMessageTimestamps(timestampOffsetMinutes)}</p>
          {status && <div className="bg-gray-450/60 size-0.5 rounded-full" />}
          <span>{status}</span>
        </div>
      </div>
      <SharedUi.Icon
        name="forMessage"
        className={clsx(
          'absolute bottom-0 size-4',
          color === 'to' ? 'text-glaucous-50 -right-1 scale-x-[-1]' : 'text-dark-gray-950 -left-1',
          lastMessage ? 'block' : 'hidden',
        )}
      />
    </div>
  )
}
