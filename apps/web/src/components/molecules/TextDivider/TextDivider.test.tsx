import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TextDivider } from './TextDivider.tsx'

describe('TextDivider', () => {
  it('renders centered divider text', () => {
    render(<TextDivider text="ou entre com outras contas" />)

    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
  })
})
