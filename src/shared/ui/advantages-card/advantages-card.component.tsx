import { type SharedTypes, SharedUi } from '@shared'
import type { IconName } from '@shared/ui/icon/icon.component'
import clsx from 'clsx'

type Props = SharedTypes.Ui.PropsWithClassName<{
  text: string
  icon: IconName
}>

export const AdvantagesCard = (props: Props) => {
  const { className, text, icon, ...restProps } = props

  return (
    <div
      className={clsx(
        'from-dark-gray-850 to-dark-gray-920 flex w-full flex-col items-center justify-between gap-4 rounded-2xl bg-gradient-to-r px-3 py-4 md:gap-10 md:rounded-4xl md:pt-5 md:pb-10',
        className,
      )}
      {...restProps}
    >
      <span className="text-gray-450/60 text-center text-sm md:text-lg">{text}</span>
      <SharedUi.Icon name={icon} className="size-18 md:size-20" />
    </div>
  )
}
