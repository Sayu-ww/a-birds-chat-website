import { SharedUi, type SharedTypes } from '@shared'
import { NavLinkUrls } from '@shared/lib/enums'
import clsx from 'clsx'

type Props = SharedTypes.Ui.PropsWithClassName<{
  isMobileNavigationMenuOpen: boolean
  setIsMobileNavigationMenuOpen: (isOpen: boolean) => void
}>

const navLinks = [
  {
    text: 'Main page',
    href: NavLinkUrls.Main,
  },
  {
    text: 'Contacts',
    href: NavLinkUrls.Contacts,
  },
]

export const Header = (props: Props) => {
  const { className, isMobileNavigationMenuOpen, setIsMobileNavigationMenuOpen, ...restProps } = props

  return (
    <div
      className={clsx('border-dark-gray-950 flex items-center justify-between border-b py-2', className)}
      {...restProps}
    >
      <SharedUi.Link to="/" className="hidden md:flex">
        <SharedUi.Icon name="logo" className="h-10 w-37" />
      </SharedUi.Link>

      <SharedUi.Button
        variant="color:none"
        className="flex md:hidden"
        onClick={() => setIsMobileNavigationMenuOpen(!isMobileNavigationMenuOpen)}
      >
        <SharedUi.Icon name={isMobileNavigationMenuOpen ? 'cross' : 'menu'} className="h-6 w-6" />
      </SharedUi.Button>

      <div className={'flex items-center gap-6'}>
        {navLinks.map(({ text, href }, i) => (
          <SharedUi.Link
            key={i}
            to={href}
            className={clsx('hidden font-semibold md:flex', i === 2 && 'bg-blue-550 rounded-full px-6 py-2')}
          >
            {text}
          </SharedUi.Link>
        ))}
        <SharedUi.Button variant="color:primary size:sm">Eng</SharedUi.Button>
      </div>
    </div>
  )
}
