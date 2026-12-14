import type { MouseEventHandler } from 'react'
import { AuthFooterPrompt } from '../../components/molecules/AuthFooterPrompt/AuthFooterPrompt.tsx'
import {
  LoginForm,
  type LoginFormValues,
} from '../../components/organisms/LoginForm/LoginForm.tsx'
import { SocialAuthSection } from '../../components/organisms/SocialAuthSection/SocialAuthSection.tsx'
import { AuthTemplate } from '../../components/templates/AuthTemplate/AuthTemplate.tsx'

export type LoginPageProps = {
  onLogin?: (values: LoginFormValues) => void | Promise<void>
  onSocialLogin?: (providerId: string) => void
  forgotPasswordHref?: string
  onForgotPasswordClick?: MouseEventHandler<HTMLAnchorElement>
  registerHref?: string
  onRegisterClick?: MouseEventHandler<HTMLAnchorElement>
  isSubmitting?: boolean
}

export function LoginPage({
  onLogin,
  onSocialLogin,
  forgotPasswordHref = '#esqueci-a-senha',
  onForgotPasswordClick,
  registerHref = '#cadastro',
  onRegisterClick,
  isSubmitting = false,
}: LoginPageProps) {
  return (
    <AuthTemplate
      bannerSrc="/banner-login.png"
      bannerAlt="Ilustração CodeConnect de uma pessoa desenvolvedora usando notebook"
      title="Login"
      subtitle="Boas-vindas! Faça seu login."
      socialSection={<SocialAuthSection onProviderSelect={onSocialLogin} />}
      footer={
        <AuthFooterPrompt
          prompt="Ainda não tem conta?"
          actionLabel="Crie seu cadastro!"
          actionHref={registerHref}
          actionIcon="clipboard"
          onActionClick={onRegisterClick}
        />
      }
    >
      <LoginForm
        onSubmit={onLogin}
        forgotPasswordHref={forgotPasswordHref}
        onForgotPasswordClick={onForgotPasswordClick}
        isSubmitting={isSubmitting}
      />
    </AuthTemplate>
  )
}
