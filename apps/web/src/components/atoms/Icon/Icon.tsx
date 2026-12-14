import type { SVGProps } from 'react'

export type IconName = 'arrow-right' | 'clipboard' | 'check'

export type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName
  label?: string
}

export function Icon({ name, label, className = 'h-5 w-5', ...props }: IconProps) {
  const accessibilityProps = label
    ? { role: 'img' as const, 'aria-label': label }
    : { 'aria-hidden': true as const }

  if (name === 'clipboard') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        {...accessibilityProps}
        {...props}
      >
        <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
      </svg>
    )
  }

  if (name === 'check') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        {...accessibilityProps}
        {...props}
      >
        <path d="M5 12.5 9.5 17 19 7.5" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...accessibilityProps}
      {...props}
    >
      <path d="M5 12h14m0 0-5-5m5 5-5 5" />
    </svg>
  )
}
