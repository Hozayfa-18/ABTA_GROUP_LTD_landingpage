import { render, screen } from '@testing-library/react'
import Card from '../Card'

describe('Card', () => {
  it('renders children', () => {
    render(<Card>Card content</Card>)
    expect(screen.getByText('Card content')).toBeInTheDocument()
  })

  it('adds accent top border when accentTop is true', () => {
    const { container } = render(<Card accentTop>Content</Card>)
    expect(container.firstChild).toHaveClass('border-t-accent')
  })

  it('adds elevated shadow when elevated is true', () => {
    const { container } = render(<Card elevated>Content</Card>)
    expect(container.firstChild).toHaveClass('shadow-md')
  })
})
