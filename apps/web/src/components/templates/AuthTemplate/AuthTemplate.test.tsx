import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthTemplate } from './AuthTemplate.tsx'

describe('AuthTemplate', () => {
  it('renders banner, title, subtitle, form slot, social slot, and footer slot', () => {
    render(
      <AuthTemplate
        bannerSrc="/banner-login.png"
        bannerAlt="Banner de login"
        title="Login"
        subtitle="Boas-vindas! Faça seu login."
        socialSection={<div>Social Auth Slot</div>}
        footer={<div>Footer Slot</div>}
      >
        <div>Form Slot</div>
      </AuthTemplate>,
    )

    const banner = screen.getByRole('img', { name: 'Banner de login' })
    expect(banner).toHaveAttribute('src', '/banner-login.png')
    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(screen.getByText('Boas-vindas! Faça seu login.')).toBeInTheDocument()
    expect(screen.getByText('Form Slot')).toBeInTheDocument()
    expect(screen.getByText('Social Auth Slot')).toBeInTheDocument()
    expect(screen.getByText('Footer Slot')).toBeInTheDocument()
  })

  it('supports reuse for sign-up layout without optional slots', () => {
    render(
      <AuthTemplate
        bannerSrc="/banner-cadastro.png"
        bannerAlt="Banner de cadastro"
        title="Cadastro"
        subtitle="Olá! Preencha seus dados."
      >
        <div>Register Form Slot</div>
      </AuthTemplate>,
    )

    expect(
      screen.getByRole('heading', { level: 1, name: 'Cadastro' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Olá! Preencha seus dados.')).toBeInTheDocument()
    expect(screen.getByText('Register Form Slot')).toBeInTheDocument()
  })
})
