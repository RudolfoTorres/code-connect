import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { LoginPage } from './LoginPage.tsx'

describe('LoginPage', () => {
  it('renders complete login layout with banner, form, social accounts, and sign-up CTA', () => {
    render(<LoginPage registerHref="/cadastro" forgotPasswordHref="/esqueci-a-senha" />)

    expect(
      screen.getByRole('img', {
        name: /ilustração codeconnect de uma pessoa desenvolvedora usando notebook/i,
      }),
    ).toHaveAttribute('src', '/banner-login.png')

    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(screen.getByText('Boas-vindas! Faça seu login.')).toBeInTheDocument()

    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'Lembrar-me' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Esqueci a senha' })).toHaveAttribute(
      'href',
      '/esqueci-a-senha',
    )

    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Gmail' })).toBeInTheDocument()

    expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute(
      'href',
      '/cadastro',
    )
  })

  it('triggers login and social login callbacks on user interaction', async () => {
    const user = userEvent.setup()
    const handleLogin = vi.fn()
    const handleSocialLogin = vi.fn()

    render(<LoginPage onLogin={handleLogin} onSocialLogin={handleSocialLogin} />)

    await user.type(screen.getByLabelText('Email ou usuário'), 'usuario123')
    await user.type(screen.getByLabelText('Senha'), '1234567')
    await user.click(screen.getByRole('button', { name: /login/i }))

    expect(handleLogin).toHaveBeenCalledWith({
      identifier: 'usuario123',
      password: '1234567',
      rememberMe: false,
    })

    await user.click(screen.getByRole('button', { name: 'Github' }))
    expect(handleSocialLogin).toHaveBeenCalledWith('github')
  })
})
