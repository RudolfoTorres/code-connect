import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button.tsx'

describe('Button', () => {
  it('renders label, trailing icon, and handles click events', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(
      <Button onClick={handleClick} trailingIcon={<span data-testid="arrow">→</span>}>
        Login
      </Button>,
    )

    const button = screen.getByRole('button', { name: /login/i })
    expect(button).toHaveAttribute('type', 'button')
    expect(screen.getByTestId('arrow')).toBeInTheDocument()

    await user.click(button)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('does not trigger onClick when disabled', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(
      <Button disabled onClick={handleClick}>
        Login
      </Button>,
    )

    const button = screen.getByRole('button', { name: /login/i })
    expect(button).toBeDisabled()

    await user.click(button)
    expect(handleClick).not.toHaveBeenCalled()
  })
})
