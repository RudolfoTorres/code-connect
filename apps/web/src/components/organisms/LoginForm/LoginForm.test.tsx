import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { LoginForm } from './LoginForm.tsx'

describe('LoginForm', () => {
  it('renders fields, remember-me checkbox, forgot-password link, and submit button', () => {
    render(<LoginForm forgotPasswordHref="/recuperar-senha" />)

    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'Lembrar-me' })).not.toBeChecked()
    expect(screen.getByRole('link', { name: 'Esqueci a senha' })).toHaveAttribute(
      'href',
      '/recuperar-senha',
    )
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
  })

  it('validates required fields and clears error once the user types', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn()

    render(<LoginForm onSubmit={handleSubmit} />)

    await user.click(screen.getByRole('button', { name: /login/i }))

    expect(handleSubmit).not.toHaveBeenCalled()
    expect(screen.getByText('Informe seu email ou usuário.')).toBeInTheDocument()
    expect(screen.getByText('Informe sua senha.')).toBeInTheDocument()

    await user.type(screen.getByLabelText('Email ou usuário'), 'usuario123')
    expect(
      screen.queryByText('Informe seu email ou usuário.'),
    ).not.toBeInTheDocument()
  })

  it('submits trimmed identifier, password, and rememberMe state when valid', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn()

    render(<LoginForm onSubmit={handleSubmit} />)

    await user.type(screen.getByLabelText('Email ou usuário'), '  usuario123  ')
    await user.type(screen.getByLabelText('Senha'), 'segredo123')
    await user.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }))
    await user.click(screen.getByRole('button', { name: /login/i }))

    expect(handleSubmit).toHaveBeenCalledTimes(1)
    expect(handleSubmit).toHaveBeenCalledWith({
      identifier: 'usuario123',
      password: 'segredo123',
      rememberMe: true,
    })
  })

  it('prevents double submission when isSubmitting is true', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn()

    render(<LoginForm onSubmit={handleSubmit} isSubmitting />)

    expect(screen.getByRole('button', { name: /login/i })).toBeDisabled()

    await user.type(screen.getByLabelText('Email ou usuário'), 'usuario123')
    await user.type(screen.getByLabelText('Senha'), 'segredo123{Enter}')

    expect(handleSubmit).not.toHaveBeenCalled()
  })

  it('respects defaultRememberMe initial state', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn()

    render(<LoginForm onSubmit={handleSubmit} defaultRememberMe />)

    const checkbox = screen.getByRole('checkbox', { name: 'Lembrar-me' })
    expect(checkbox).toBeChecked()

    await user.type(screen.getByLabelText('Email ou usuário'), 'usuario123')
    await user.type(screen.getByLabelText('Senha'), 'segredo123')
    await user.click(screen.getByRole('button', { name: /login/i }))

    expect(handleSubmit).toHaveBeenCalledWith({
      identifier: 'usuario123',
      password: 'segredo123',
      rememberMe: true,
    })
  })

  it('handles async onSubmit rejections safely', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn().mockRejectedValue(new Error('Network error'))

    render(<LoginForm onSubmit={handleSubmit} />)

    await user.type(screen.getByLabelText('Email ou usuário'), 'usuario123')
    await user.type(screen.getByLabelText('Senha'), 'segredo123')
    await user.click(screen.getByRole('button', { name: /login/i }))

    expect(handleSubmit).toHaveBeenCalledTimes(1)
  })
})
