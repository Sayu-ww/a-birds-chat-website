import { type SharedTypes, SharedUi } from '@shared'
import { Consts } from '@shared/lib'
import clsx from 'clsx'

type Props = SharedTypes.Ui.PropsWithClassName<{
  timestampOffsetMinutes: number
}>

export const ContactsSection = (props: Props) => {
  const { className, timestampOffsetMinutes } = props

  return (
    <section
      className={clsx('mb-16 flex flex-col justify-center gap-6 md:my-auto md:flex-row md:gap-0', className)}
    >
      <article className="flex flex-col justify-between md:w-1/2 md:pr-40">
        <h2 className="text-3.5xl">Contacts</h2>
        <div className="relative flex flex-col gap-4">
          <p className="w-full md:hidden">Do you have any questions or suggestions?</p>
          <span className="whitespace-nowrap md:hidden">
            Please contact us at: <br />
            <SharedUi.Link to="mailto:support@abirdschat.app" variant="color:primary" className="md:hidden">
              support@abirdschat.app
            </SharedUi.Link>
          </span>
          <SharedUi.MessageCard
            variant="color:to"
            maxWidth=""
            timestampOffsetMinutes={timestampOffsetMinutes}
            status="Read"
            className="hidden md:flex"
            lastMessage={true}
          >
            <p className="text-right">Do you have any questions or suggestions?</p>
            <span className="whitespace-nowrap">
              Please contact us at:{' '}
              <SharedUi.Link to="mailto:support@abirdschat.app" variant="color:primary">
                support@abirdschat.app
              </SharedUi.Link>
            </span>
          </SharedUi.MessageCard>
          <SharedUi.Icon name="owlBlueFull" className="relative left-100 hidden size-50 md:block" />
        </div>
      </article>
      <article className="relative w-full">
        <form className="from-dark-gray-850 to-dark-gray-920 rounded-2.5xl relative z-10 flex flex-col gap-4 bg-gradient-to-r px-4 py-5">
          <span className="w-full text-center text-2xl">Label</span>
          {Consts.ContactsFields.slice(0, 2).map(({ label, placeholder }, idx) => (
            <div key={idx} className="flex flex-col gap-1">
              <label htmlFor={idx.toString()} className="text-gray-450/60 px-3">
                {label}
              </label>
              <input
                type="text"
                id={idx.toString()}
                placeholder={placeholder}
                className={clsx('bg-gray-550/18 text-gray-450/60 rounded-2xl px-3 py-2 outline-none')}
              />
            </div>
          ))}
          <div className="flex flex-col gap-1">
            <label htmlFor="message" className="text-gray-450/60 px-3">
              {Consts.ContactsFields[2].label}
            </label>
            <textarea
              id="message"
              placeholder={Consts.ContactsFields[2].placeholder}
              className="bg-gray-550/18 text-gray-450/60 h-28 resize-none rounded-2xl px-3 py-2 outline-none"
            />
          </div>

          <SharedUi.Button variant="color:primary size:md" className="w-max self-center">
            Send
          </SharedUi.Button>
        </form>
        <div className="shadow-ellipse-md shadow-blue-550 absolute bottom-60 left-50 z-0 rounded-full blur-3xl md:w-45" />
      </article>
    </section>
  )
}
