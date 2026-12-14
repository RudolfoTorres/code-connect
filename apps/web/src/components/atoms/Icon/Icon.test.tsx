import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Icon } from './Icon.tsx'

describe('Icon', () => {
  it('renders decorative icon hidden from assistive technologies by default', () => {
    const { container } = render(<Icon name="arrow-right" />)
    const svg = container.querySelector('svg')

    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('exposes accessible label when label prop is provided', () => {
    render(<Icon name="clipboard" label="Ícone de cadastro" />)

    expect(screen.getByRole('img', { name: 'Ícone de cadastro' })).toBeInTheDocument()
  })

  it('supports check icon variant', () => {
    render(<Icon name="check" label="Selecionado" />)

    expect(screen.getByRole('img', { name: 'Selecionado' })).toBeInTheDocument()
  })
})
