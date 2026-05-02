import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FAQ from '../FAQ'

describe('FAQ', () => {
  it('renders all question buttons', () => {
    render(<FAQ />)
    expect(screen.getByRole('button', { name: /Do I need prior qualifications/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /internationally recognised/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /How long do courses/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /financial support/ })).toBeInTheDocument()
  })

  it('all questions start collapsed (aria-expanded false)', () => {
    render(<FAQ />)
    const buttons = screen.getAllByRole('button')
    buttons.forEach((btn) => expect(btn).toHaveAttribute('aria-expanded', 'false'))
  })

  it('expands a question when clicked (aria-expanded true)', async () => {
    const user = userEvent.setup()
    render(<FAQ />)
    const firstButton = screen.getByRole('button', { name: /Do I need prior qualifications/ })
    await user.click(firstButton)
    expect(firstButton).toHaveAttribute('aria-expanded', 'true')
  })

  it('collapses an open question when clicked again', async () => {
    const user = userEvent.setup()
    render(<FAQ />)
    const firstButton = screen.getByRole('button', { name: /Do I need prior qualifications/ })
    await user.click(firstButton)
    await user.click(firstButton)
    expect(firstButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('closing one question does not expand another', async () => {
    const user = userEvent.setup()
    render(<FAQ />)
    const first = screen.getByRole('button', { name: /Do I need prior qualifications/ })
    const second = screen.getByRole('button', { name: /internationally recognised/ })
    await user.click(first)
    await user.click(second)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(second).toHaveAttribute('aria-expanded', 'true')
  })
})
