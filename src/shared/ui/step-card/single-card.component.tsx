import { SharedUi, type SharedTypes } from '@shared'
import clsx from 'clsx'

type Props = SharedTypes.Ui.PropsWithClassName<{
  srcPath: string
  text?: string
}>

export const SingleCard = (props: Props) => {
  const { className, srcPath, text, ...restProps } = props

  return (
    <div
      className={clsx(
        'bg-dark-gray-850 relative flex h-55 w-full flex-col items-center overflow-hidden rounded-4xl py-5 md:h-78 md:w-88.5',
        className,
      )}
      {...restProps}
    >
      <span className="text-gray-450 min-h-12 text-center whitespace-pre-line md:text-base/6">{text}</span>
      <div className="shadow-ellipse md:shadow-ellipse-md shadow-blue-550 absolute bottom-0 z-0 size-1 rotate-320 self-center rounded-full blur-3xl" />

      <SharedUi.Image
        className="absolute bottom-0 w-26 self-center md:w-42.5"
        src={`/assets/images/a-birds-fun-images/${srcPath}`}
      />
    </div>
  )
}
