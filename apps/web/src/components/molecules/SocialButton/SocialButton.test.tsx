import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SocialButton } from './SocialButton.tsx'

describe('SocialButton', () => {
  it('renders provider icon and label and triggers click callback', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    const { container } = render(
      <SocialButton label="Github" iconSrc="/github.png" onClick={handleClick} />,
    )

    const button = screen.getByRole('button', { name: 'Github' })
    const img = container.querySelector('img')

    expect(img).toHaveAttribute('src', '/github.png')

    await user.click(button)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})
