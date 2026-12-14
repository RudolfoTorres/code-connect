import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SocialAuthSection } from './SocialAuthSection.tsx'

describe('SocialAuthSection', () => {
  it('renders default divider and Github/Gmail social buttons', async () => {
    const user = userEvent.setup()
    const handleSelect = vi.fn()

    render(<SocialAuthSection onProviderSelect={handleSelect} />)

    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()

    const githubBtn = screen.getByRole('button', { name: 'Github' })
    const gmailBtn = screen.getByRole('button', { name: 'Gmail' })

    await user.click(githubBtn)
    expect(handleSelect).toHaveBeenCalledWith('github')

    await user.click(gmailBtn)
    expect(handleSelect).toHaveBeenCalledWith('gmail')
  })

  it('allows customizing divider text for sign-up reuse', () => {
    render(<SocialAuthSection dividerText="ou cadastre-se com outras contas" />)

    expect(screen.getByText('ou cadastre-se com outras contas')).toBeInTheDocument()
  })
})
