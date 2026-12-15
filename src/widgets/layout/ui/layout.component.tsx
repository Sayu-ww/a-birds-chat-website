import { type SharedTypes } from '@shared'
import { MobileNavigationModalMenu } from '@shared/ui'
import clsx from 'clsx'
import { useState } from 'react'
import { Footer } from './footer'
import { Header } from './header'

type Props = SharedTypes.Ui.PropsWithClassName<{
  children: React.ReactNode
}>

export const Layout = (props: Props) => {
  const { className, children, ...restProps } = props
  const [isMobileNavigationMenuOpen, setIsMobileNavigationMenuOpen] = useState(false)

  return (
    <div
      className={clsx('font-open-sans flex min-h-dvh flex-col bg-black text-white', className)}
      {...restProps}
    >
      <Header
        isMobileNavigationMenuOpen={isMobileNavigationMenuOpen}
        setIsMobileNavigationMenuOpen={setIsMobileNavigationMenuOpen}
        className="px-6 md:px-30"
      />
      <main className="relative flex flex-grow flex-col px-6 md:px-30">
        <MobileNavigationModalMenu
          className={clsx(
            'transition-all duration-300',
            isMobileNavigationMenuOpen ? 'flex max-h-100' : 'hidden max-h-0',
          )}
        />
        {!isMobileNavigationMenuOpen && children}
      </main>
      <hr className="text-dark-gray-950 w-full" />
      <Footer isMobileNavigationMenuOpen={isMobileNavigationMenuOpen} className="px-6 md:px-30" />
    </div>
  )
}
