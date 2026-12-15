import { type SharedTypes, SharedUi } from '@shared'
import clsx from 'clsx'

type Props = SharedTypes.Ui.PropsWithClassName<{
  // Add your props here
}>

export const BackButton = (props: Props) => {
  const { className, ...restProps } = props

  return (
    <SharedUi.Link
      to="/"
      className={clsx('flex items-center gap-2 pb-3 md:hidden', className)}
      {...restProps}
    >
      <SharedUi.Icon name="arrowLeft" className='size-4'/>
      <span className="text-blue-550 font-semibold">Home page</span>
    </SharedUi.Link>
  )
}
