import type { MouseEventHandler } from 'react'
import { Icon, type IconName } from '../../atoms/Icon/Icon.tsx'
import { Link } from '../../atoms/Link/Link.tsx'

export type AuthFooterPromptProps = {
  prompt: string
  actionLabel: string
  actionHref?: string
  actionIcon?: IconName
  onActionClick?: MouseEventHandler<HTMLAnchorElement>
  className?: string
}

export function AuthFooterPrompt({
  prompt,
  actionLabel,
  actionHref = '#',
  actionIcon,
  onActionClick,
  className = '',
}: AuthFooterPromptProps) {
  return (
    <div className={`flex flex-col items-center gap-2 text-center ${className}`.trim()}>
      <p className="text-[15px] text-ink">{prompt}</p>
      <Link
        href={actionHref}
        variant="accent"
        onClick={onActionClick}
        trailingIcon={
          actionIcon ? <Icon name={actionIcon} className="h-6 w-6" /> : undefined
        }
      >
        {actionLabel}
      </Link>
    </div>
  )
}
