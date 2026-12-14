import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Checkbox } from './Checkbox.tsx'

describe('Checkbox', () => {
  it('renders with accessible label and toggles checked state on click', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    render(<Checkbox label="Lembrar-me" onChange={handleChange} />)

    const checkbox = screen.getByRole('checkbox', { name: 'Lembrar-me' })
    expect(checkbox).not.toBeChecked()

    await user.click(screen.getByText('Lembrar-me'))
    expect(checkbox).toBeChecked()
    expect(handleChange).toHaveBeenCalledTimes(1)
  })
})
