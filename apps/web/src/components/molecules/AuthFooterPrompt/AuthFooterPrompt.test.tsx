import type { MouseEvent } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { AuthFooterPrompt } from './AuthFooterPrompt.tsx'

describe('AuthFooterPrompt', () => {
  it('renders prompt text, action link, and handles click', async () => {
    const user = userEvent.setup()
    const handleActionClick = vi.fn((event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()
    })

    const { container } = render(
      <AuthFooterPrompt
        prompt="Ainda não tem conta?"
        actionLabel="Crie seu cadastro!"
        actionHref="/cadastro"
        actionIcon="clipboard"
        onActionClick={handleActionClick}
      />,
    )

    expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
    const link = screen.getByRole('link', { name: 'Crie seu cadastro!' })
    expect(link).toHaveAttribute('href', '/cadastro')
    expect(container.querySelector('svg')).toBeInTheDocument()

    await user.click(link)
    expect(handleActionClick).toHaveBeenCalledTimes(1)
  })
})
