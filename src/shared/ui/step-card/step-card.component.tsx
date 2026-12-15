import { type SharedTypes, SharedUi } from '@shared'
import clsx from 'clsx'
import { SingleCard } from './single-card.component'

type Props = SharedTypes.Ui.PropsWithClassName

export const StepCard = (props: Props) => {
  const { className } = props
  return (
    <div className={clsx('flex flex-col gap-6', className)}>
      <div className="flex flex-col justify-center gap-6 md:flex-row">
        <div className="bg-dark-gray-850 relative flex h-55 w-full flex-col items-center gap-2 overflow-hidden rounded-4xl px-4 py-5 md:h-78 md:w-88.5 md:flex-1 md:gap-10">
          <span className="text-gray-450 min-h-12 md:text-base/6">
            You and your partner open <br /> A-Birds Chat on your iPhones
          </span>

          <div className="shadow-ellipse md:shadow-ellipse-md shadow-blue-550 absolute bottom-0 left-10 z-0 size-10 rotate-320 rounded-full blur-3xl" />
          <SharedUi.Icon
            className="absolute bottom-0 left-10 size-30 md:-bottom-6 md:-left-7.5 md:size-50"
            name="owlBlueFull"
          />
          <div className="shadow-ellipse md:shadow-ellipse-md bg-red absolute right-10 bottom-0 z-0 size-10 rotate-320 rounded-full shadow-red-500 blur-3xl md:right-0" />
          <SharedUi.Icon
            className="absolute right-10 bottom-0 size-30 md:-right-7.5 md:-bottom-6 md:size-50"
            name="owlRedFull"
          />
        </div>

        <SingleCard srcPath="phone-qr.webp" text={'The app creates a unique\n chat key on each device'} />

        <div className="bg-dark-gray-850 relative flex h-55 w-full flex-col items-center overflow-hidden rounded-4xl px-4 py-5 md:h-78 md:w-129">
          <span className="text-gray-450 min-h-12 text-center md:text-base/6">
            Both of you scan each other&#39;s QR codes <br /> to create a private chat
          </span>

          <div className="shadow-ellipse md:shadow-ellipse-md shadow-blue-550 absolute bottom-15 left-25 z-0 size-px rotate-320 rounded-full blur-3xl" />
          <SharedUi.Image
            className="absolute bottom-0 left-10 w-26 md:w-42.5"
            src="/assets/images/a-birds-fun-images/phone-in-phone.webp"
          />
          <div className="shadow-ellipse md:shadow-ellipse-md shadow-mint-150 absolute right-25 bottom-15 z-0 size-px rotate-320 rounded-full blur-3xl" />
          <SharedUi.Image
            className="absolute right-10 bottom-0 w-26 md:w-42.5"
            src="/assets/images/a-birds-fun-images/phone-succes-mark.webp"
          />
        </div>
      </div>
      <div className="flex flex-col gap-6 md:flex-row">
        <SingleCard
          srcPath="phone-lock-mark.webp"
          text={'Devices exchange data\n and connect after scanning'}
        />

        <div className="bg-dark-gray-850 relative flex h-55 w-full flex-col items-center gap-2.5 overflow-hidden rounded-4xl px-4 py-5 md:h-78 md:w-129 md:flex-1">
          <span className="text-gray-450 min-h-12 text-center md:text-base/6">
            You can freely exchange messages in the chat <br className="hidden md:block" /> during a meeting
            or event
          </span>

          <div className="shadow-ellipse md:shadow-ellipse-md md shadow-blue-550 absolute bottom-0 left-40 z-0 size-1 rotate-320 rounded-full blur-3xl" />
          <SharedUi.Image
            className="absolute bottom-0 left-0 size-30 md:size-50"
            src="/assets/images/a-birds-fun-images/cut-blue-owl.webp"
          />
          <SharedUi.Image
            className="absolute bottom-0 left-22 w-25 md:left-40 md:w-42.5"
            src="/assets/images/a-birds-fun-images/phone-message.webp"
          />

          <SharedUi.Icon className="absolute right-0 bottom-0 size-25 md:size-40" name="owlRedFull" />
        </div>

        <SingleCard
          srcPath="phone-trash.webp"
          text={'When the conversation ends,\nyou can simply close the chat'}
        />
      </div>
    </div>
  )
}
