import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Label } from './Label.tsx'

describe('Label', () => {
  it('renders label text and associates with target input via htmlFor', () => {
    render(
      <div>
        <Label htmlFor="email-field">Email ou usuário</Label>
        <input id="email-field" />
      </div>,
    )

    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
  })
})
