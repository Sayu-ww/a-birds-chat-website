import type { SharedTypes } from '@shared'

export const AdvantagesList: SharedTypes.Ui.AdvantageType[] = [
  { text: 'Instant private chats via QR codes', icon: 'qr' },
	{ text: 'No sign-up or account required', icon: 'notPin' },
  { text: 'Made for temporary conversations', icon: 'clock' },
  { text: 'Simple and lightweight interface', icon: 'tg' },
  { text: 'User-initiated connections only', icon: 'approved' },
]

export const MessageContent = {
  intro: 'A-Birds Chat lets you create a private chat instantly by connecting two devices with a QR code.',
  design:
    'The app is designed for temporary conversations during meetings, events, and casual in-person interactions. There is no registration, no accounts, and no contact lists — just scan and start chatting.',
  usage:
    'Each chat is created voluntarily by the users and can be used for quick coordination, sharing messages, or short conversations without long-term commitments.',
  summary:
    'A-Birds Chat is suitable for anyone who needs a fast and simple way to communicate for a limited time.',
} as const
