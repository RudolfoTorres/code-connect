import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { FormField } from './FormField.tsx'

describe('FormField', () => {
  it('associates label with input and accepts user input', async () => {
    const user = userEvent.setup()

    render(<FormField label="Email ou usuário" placeholder="usuario123" />)

    const input = screen.getByLabelText('Email ou usuário')
    expect(input).toHaveAttribute('placeholder', 'usuario123')
    expect(input).not.toHaveAttribute('aria-invalid')

    await user.type(input, 'dev@codeconnect.com')
    expect(input).toHaveValue('dev@codeconnect.com')
  })

  it('displays accessible error message and marks input as invalid', () => {
    render(<FormField label="Senha" type="password" error="Informe sua senha." />)

    const input = screen.getByLabelText('Senha')
    const alert = screen.getByRole('alert')

    expect(alert).toHaveTextContent('Informe sua senha.')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-describedby', alert.id)
  })
})
