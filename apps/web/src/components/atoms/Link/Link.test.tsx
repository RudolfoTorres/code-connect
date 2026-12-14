import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Link } from './Link.tsx'

describe('Link', () => {
  it('renders anchor with href and children', () => {
    render(<Link href="/esqueci-a-senha">Esqueci a senha</Link>)

    const link = screen.getByRole('link', { name: 'Esqueci a senha' })
    expect(link).toHaveAttribute('href', '/esqueci-a-senha')
  })

  it('renders trailing icon when provided in accent variant', () => {
    render(
      <Link
        href="/cadastro"
        variant="accent"
        trailingIcon={<span data-testid="clipboard-icon" />}
      >
        Crie seu cadastro!
      </Link>,
    )

    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute(
      'href',
      '/cadastro',
    )
    expect(screen.getByTestId('clipboard-icon')).toBeInTheDocument()
  })
})
