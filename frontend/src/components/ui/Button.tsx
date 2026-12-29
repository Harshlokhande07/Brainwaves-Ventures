import { ArrowRight } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'gold' | 'ghost'

type BaseProps = {
  variant?: Variant
  arrow?: boolean
  children: ReactNode
  className?: string
}

type LinkButtonProps = BaseProps & {
  to: string
  href?: never
}

type AnchorButtonProps = BaseProps & {
  href: string
  to?: never
}

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never
    href?: never
  }

export type ButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-navy-950 text-white hover:bg-navy-950/90 focus-visible:outline-navy-950',
  gold:
    'bg-gold-500 text-navy-950 hover:bg-gold-500/90 focus-visible:outline-gold-500',
  ghost:
    'border border-navy-950/15 bg-white/70 text-navy-950 hover:border-navy-950/35 hover:bg-white focus-visible:outline-navy-950',
}

export default function Button(props: ButtonProps) {
  const { variant = 'primary', arrow = false, children, className = '' } = props
  const classes = `group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-btn px-6 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60 ${variantClasses[variant]} ${className}`

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          size={16}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </>
  )

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {content}
      </Link>
    )
  }

  if ('href' in props && props.href) {
    return (
      <a href={props.href} className={classes}>
        {content}
      </a>
    )
  }

  const {
    variant: _v,
    arrow: _a,
    children: _c,
    className: _cl,
    to: _to,
    href: _href,
    type = 'button',
    ...buttonProps
  } = props as NativeButtonProps
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  )
}
