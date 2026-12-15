import type { SharedTypes } from '@shared'

export const DesktopMessageCards: SharedTypes.Ui.IndexPageMessageCard[] = [
  {
    variant: 'color:from',
    size: 'md',
    className: 'hidden md:flex',
    content: (
      <p>
        A-Birds Chat lets you create a private chat instantly by connecting two devices with a QR code. <br />
        The app is designed for temporary conversations during meetings, events, and casual in-person
        interactions. There is no registration, no accounts, and no contact lists — just scan and start
        chatting. <br /> Each chat is created voluntarily by the users and can be used for quick coordination,
        sharing messages, or short conversations without long-term commitments.
      </p>
    ),
  },
  {
    variant: 'color:to',
    size: 'md',
    maxWidth: 'max-w-5/6 md:w-max',
    status: 'Read',
    className: 'hidden md:flex',
    content: (
      <p className="text-end">
        A-Birds Chat is suitable for anyone who needs a fast and simple way to communicate for a limited time.
      </p>
    ),
  },
]

export const MobileMessageCards: SharedTypes.Ui.IndexPageMessageCard[] = [
  {
    variant: 'color:from',
    size: 'sm',
    lastMessage: true,
    status: undefined,
    className: 'flex md:hidden',
    content: (
      <p>A-Birds Chat lets you create a private chat instantly by connecting two devices with a QR code.</p>
    ),
  },
  {
    variant: 'color:to',
    size: 'sm',
    maxWidth: 'max-w-5/6 md:w-max',
    status: 'Read',
    className: 'flex md:hidden',
    content: (
      <p>
        The app is designed for temporary conversations during meetings, events, and in-person interactions.
      </p>
    ),
  },
  {
    variant: 'color:to',
    size: 'sm',
    maxWidth: 'max-w-6/8 md:w-max',
    lastMessage: true,
    status: 'Read',
    className: 'flex md:hidden',
    content: (
      <p>There is no registration, no accounts, and no contact lists. Just scan and start chatting.</p>
    ),
  },
  {
    variant: 'color:from',
    size: 'sm',
    className: 'flex md:hidden',
    content: (
      <p>
        Each chat is created voluntarily by the users and can be used for quick coordination, sharing
        messages, or short conversations without long-term commitments.
      </p>
    ),
  },
  {
    variant: 'color:from',
    size: 'sm',
    lastMessage: true,
    className: 'flex md:hidden',
    content: (
      <p>
        A-Birds Chat is suitable for anyone who needs a fast and simple way to communicate for a limited time.
      </p>
    ),
  },
]
