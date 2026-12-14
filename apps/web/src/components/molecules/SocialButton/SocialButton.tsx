import type { ButtonHTMLAttributes } from 'react'

export type SocialButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  iconSrc: string
}

export function SocialButton({
  label,
  iconSrc,
  type = 'button',
  className = '',
  ...props
}: SocialButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer flex-col items-center gap-1.5 rounded-lg px-2 py-1 text-[15px] text-ink transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 ${className}`.trim()}
      {...props}
    >
      <img
        src={iconSrc}
        alt=""
        aria-hidden="true"
        className="h-8 w-8 object-contain"
      />
      <span>{label}</span>
    </button>
  )
}
