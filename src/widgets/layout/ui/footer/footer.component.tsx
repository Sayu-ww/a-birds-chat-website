import { SharedUi, type SharedTypes } from '@shared'
import { NavLinkUrls } from '@shared/lib/enums'
import clsx from 'clsx'

type Props = SharedTypes.Ui.PropsWithClassName<{
  isMobileNavigationMenuOpen: boolean
}>

export const Footer = (props: Props) => {
  const { className, isMobileNavigationMenuOpen, ...restProps } = props

  return (
    <footer
      className={clsx(
        'text-gray-30 text-gray-450/60 flex w-full flex-col items-center justify-between gap-3 py-3 md:flex-row md:items-start md:py-6',
        className,
      )}
      {...restProps}
    >
      <div className={clsx('mt-6 flex flex-col md:hidden', isMobileNavigationMenuOpen && 'hidden')}>
        <SharedUi.Link className="text-blue-550 underline" to="/privacy-policy">
          Privacy policy
        </SharedUi.Link>
        <SharedUi.Link className="text-blue-550 underline" to="/terms-of-use">
          Terms of use
        </SharedUi.Link>
      </div>
      <SharedUi.Link
        to="https://maps.app.goo.gl/Uown9DyAxjqad5Jq8"
        target="_blank"
        className="text-center md:flex-2 md:text-left"
      >
        196 Wharfside Street, Office / Unit 19 84,
        <br />
        Birmingham, B1 1RN, United Kingdom
      </SharedUi.Link>

      <SharedUi.Link to="mailto:info@lyskimasaski.work" className="text-center md:flex-2 md:text-left">
        Email: <br className="hidden md:block" />
        <span className="text-blue-550 decoration-blue-550 underline decoration-1">
          info@lyskimasaski.work
        </span>
      </SharedUi.Link>

      <div className="hidden justify-end md:flex md:flex-1">
        <div className="flex flex-col text-center">
          <SharedUi.Link
            className="text-blue-550 decoration-blue-550 underline decoration-1"
            to={NavLinkUrls.PrivacyPolicy}
          >
            Privacy policy
          </SharedUi.Link>
          <SharedUi.Link
            className="text-blue-550 decoration-blue-550 underline decoration-1"
            to={NavLinkUrls.TermsOfUse}
          >
            Terms of use
          </SharedUi.Link>
        </div>
      </div>
    </footer>
  )
}
