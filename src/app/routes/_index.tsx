import { SharedUi } from '@shared'
import { Consts } from '@shared/lib'
import { StepCard } from '@shared/ui'
import { LayoutUi } from '@widgets/layout'
import clsx from 'clsx'

export default function IndexRoute() {
  const desktopMessagesCount = Consts.DesktopMessageCards.length
  const mobileMessagesCount = Consts.MobileMessageCards.length

  return (
    <LayoutUi.Layout>
      <section className="border-dark-gray-950 flex-center relative -mx-6 flex flex-col-reverse gap-5 overflow-hidden border-b-1 pt-10 md:-mx-30 md:flex-row md:gap-22">
        <SharedUi.Image
          src="/assets/images/smartphone-with-owl-feathers.webp"
          className="relative z-10 md:h-183.75"
        />
        <article className="flex-center relative z-10 flex-col gap-12">
          <div className="px-10 text-center md:px-0">
            <h1 className="md:text-6.5xl font-bangers text-5xl uppercase">A-BIRDS chat</h1>
            <span className="md:text-3.5xl text-2xl">Temporary private chats without registration</span>
          </div>
          <SharedUi.Link
            to="https://apps.apple.com/ru/iphone/today"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SharedUi.Icon name="appStore" className="h-16 cursor-pointer" />
          </SharedUi.Link>
        </article>
        <div className="shadow-ellipse-md shadow-blue-550 bg-blue-550 absolute bottom-26 z-0 size-16 rounded-4xl blur-3xl md:bottom-30 md:left-79 md:size-30" />
      </section>
      <hr className="text-dark-gray-950 -mx-6 md:-mx-30" />

      <section className={clsx('flex flex-col gap-4 pt-16 pb-10 md:gap-8 md:pt-30 md:pb-20')}>
        <span className="md:text-3.5xl text-2xl">Temporary chats for meetings and events</span>

        <div className="flex flex-col gap-2 md:gap-4">
          {Consts.DesktopMessageCards.map(
            ({ variant, size, maxWidth, status, className, content }, index) => (
              <SharedUi.MessageCard
                key={`desktop-message-${index}`}
                variant={variant}
                lastMessage={true}
                size={size}
                maxWidth={maxWidth}
                timestampOffsetMinutes={index}
                status={status}
                className={className}
              >
                {content}
              </SharedUi.MessageCard>
            ),
          )}

          {Consts.MobileMessageCards.map(
            ({ variant, size, maxWidth, status, lastMessage, className, content }, index) => (
              <SharedUi.MessageCard
                key={`mobile-message-${index}`}
                variant={variant}
                size={size}
                maxWidth={maxWidth}
                timestampOffsetMinutes={desktopMessagesCount + index}
                status={status}
                lastMessage={lastMessage}
                className={className}
              >
                {content}
              </SharedUi.MessageCard>
            ),
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 md:flex md:gap-6">
          {Consts.AdvantagesList.map(({ icon, text }, index) => (
            <SharedUi.AdvantagesCard
              icon={icon}
              text={text}
              key={index}
              className={clsx(icon === 'notPin' ? 'order-first col-span-2 md:order-none' : 'w-1/2')}
            />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6 pt-10 md:pt-20">
        <h2 className="text-3.5xl">How does it work?</h2>
        <p className="text-xl font-normal">
          A-Birds Chat helps you quickly create a temporary private chat for meetings and events.
          <br /> Just scan the QR code, connect to another user, and start chatting—no accounts, contact
          lists, or lengthy setup required.
        </p>

        <StepCard />
      </section>

      <section
        className={clsx(
          'hidden flex-col items-center justify-center gap-16 pt-16 pb-10 md:flex md:flex-row md:pt-30 md:pb-20',
        )}
      >
        <article className="flex flex-col gap-8">
          <h2 className="text-3.5xl">Create your first private chat now</h2>
          <div className="flex h-16 justify-center gap-3">
            <SharedUi.Image src="/assets/images/appIconDark.webp" className="cursor-pointer" />

            <SharedUi.Link
              to="https://apps.apple.com/ru/iphone/today"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SharedUi.Icon name="appStore" className="h-full cursor-pointer" />
            </SharedUi.Link>
          </div>
        </article>
        <div className="relative">
          <SharedUi.Image src="/assets/images/phone-with-auth.webp" className="relative z-10 h-115" />
          <div className="shadow-ellipse-md shadow-blue-550 absolute bottom-60 left-27 z-0 size-px rotate-320 rounded-full blur-3xl" />
        </div>
      </section>

      <SharedUi.ContactsSection
        timestampOffsetMinutes={desktopMessagesCount + mobileMessagesCount}
        className="pt-16 pb-10 md:pt-30 md:pb-20"
      />
    </LayoutUi.Layout>
  )
}
