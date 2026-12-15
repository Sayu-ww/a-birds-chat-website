import { Suspense, lazy } from 'react'

const Icons = {
  // icon: lazy(() => import('@assets/icons/icon.svg?react')),
  // favicon: lazy(() => import('@assets/icons/favicon.svg?react')),
  logo: lazy(() => import('@assets/icons/logo.svg?react')),
	cross: lazy(() => import('@assets/icons/cross.svg?react')),
  appStore: lazy(() => import('@assets/icons/app-store.svg?react')),
  forMessage: lazy(() => import('@assets/icons/for-message.svg?react')),
  qr: lazy(() => import('@assets/icons/qr.svg?react')),
  approved: lazy(() => import('@assets/icons/approved.svg?react')),
  clock: lazy(() => import('@assets/icons/clock.svg?react')),
  notPin: lazy(() => import('@assets/icons/not-pin.svg?react')),
  tg: lazy(() => import('@assets/icons/tg.svg?react')),
  owlBlueFull: lazy(() => import('@assets/icons/owl-blue-full.svg?react')),
  owlRedFull: lazy(() => import('@assets/icons/owl-red-full.svg?react')),
  menu: lazy(() => import('@assets/icons/menu.svg?react')),
  arrowLeft: lazy(() => import('@assets/icons/arrow-left.svg?react')),
} as const

export type IconName = keyof typeof Icons

type IconProps = React.SVGAttributes<SVGElement> & {
  name: IconName
}

export function Icon(props: IconProps) {
  const { name, ...restProps } = props

  const Icon = Icons[name] as React.FC<React.SVGProps<SVGSVGElement>>

  return Icon ? (
    <Suspense fallback={null}>
      <Icon role="img" {...restProps} />
    </Suspense>
  ) : null
}
