import type { SharedTypes } from '@shared'
import { SharedLib, SharedUi } from '@shared'
import clsx from 'clsx'

type Props = SharedTypes.Ui.PropsWithClassName<{
}>

type NavLinkItem = {
  text: string
  path: SharedLib.Enums.NavLinkUrls
}

const NavLinksContent: NavLinkItem[] = [
  {
    text: 'Main',
    path: SharedLib.Enums.NavLinkUrls.Main,
  },
  {
    text: 'Contacts',
    path: SharedLib.Enums.NavLinkUrls.Contacts,
  },
  {
    text: 'Privacy Policy',
    path: SharedLib.Enums.NavLinkUrls.PrivacyPolicy,
  },
  {
    text: 'Terms of Use',
    path: SharedLib.Enums.NavLinkUrls.TermsOfUse,
  },
]

export const MobileNavigationModalMenu = (props: Props) => {
  const { className, ...restProps } = props

  return (
    <div className={clsx('absolute -mx-6 z-100 flex size-full flex-col gap-4 bg-black p-6', className)} {...restProps}>
      {NavLinksContent.map(({ text, path }, index) => (
        <SharedUi.Link
          key={index}
          to={path}
          className="from-dark-gray-850 text-center to-dark-gray-920 text-xl w-full gap-2.5 rounded-full bg-gradient-to-r p-3 text-white"
        >
          {text}
        </SharedUi.Link>
      ))}
    </div>
  )
}
