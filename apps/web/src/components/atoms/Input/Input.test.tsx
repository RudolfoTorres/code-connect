import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Input } from './Input.tsx'

describe('Input', () => {
  it('renders placeholder and allows typing', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    render(<Input placeholder="usuario123" aria-label="Usuário" onChange={handleChange} />)

    const input = screen.getByRole('textbox', { name: 'Usuário' })
    expect(input).toHaveAttribute('placeholder', 'usuario123')

    await user.type(input, 'ada')
    expect(input).toHaveValue('ada')
    expect(handleChange).toHaveBeenCalled()
  })

  it('marks input as invalid when hasError is true', () => {
    render(<Input aria-label="Email" hasError />)

    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute(
      'aria-invalid',
      'true',
    )
  })
})
