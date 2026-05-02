import { render, screen } from '@testing-library/react'
import SectionLabel from '../SectionLabel'

describe('SectionLabel', () => {
  it('renders the label text', () => {
    render(<SectionLabel>Our Programs</SectionLabel>)
    expect(screen.getByText('Our Programs')).toBeInTheDocument()
  })

  it('applies mono font and tracking classes', () => {
    render(<SectionLabel>Test</SectionLabel>)
    const label = screen.getByText('Test')
    expect(label).toHaveClass('font-mono')
    expect(label).toHaveClass('uppercase')
  })
})
