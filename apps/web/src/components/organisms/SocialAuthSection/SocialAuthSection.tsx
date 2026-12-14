import { SocialButton } from '../../molecules/SocialButton/SocialButton.tsx'
import { TextDivider } from '../../molecules/TextDivider/TextDivider.tsx'

export type SocialProvider = {
  id: string
  label: string
  iconSrc: string
}

export type SocialAuthSectionProps = {
  dividerText?: string
  providers?: ReadonlyArray<SocialProvider>
  onProviderSelect?: (providerId: string) => void
  className?: string
}

const DEFAULT_SOCIAL_PROVIDERS: ReadonlyArray<SocialProvider> = [
  { id: 'github', label: 'Github', iconSrc: '/github.png' },
  { id: 'gmail', label: 'Gmail', iconSrc: '/gmail.png' },
]

export function SocialAuthSection({
  dividerText = 'ou entre com outras contas',
  providers = DEFAULT_SOCIAL_PROVIDERS,
  onProviderSelect,
  className = '',
}: SocialAuthSectionProps) {
  return (
    <div className={`flex flex-col items-center gap-5 ${className}`.trim()}>
      <TextDivider text={dividerText} />
      <div className="flex items-center justify-center gap-6">
        {providers.map((provider) => (
          <SocialButton
            key={provider.id}
            label={provider.label}
            iconSrc={provider.iconSrc}
            onClick={() => onProviderSelect?.(provider.id)}
          />
        ))}
      </div>
    </div>
  )
}
