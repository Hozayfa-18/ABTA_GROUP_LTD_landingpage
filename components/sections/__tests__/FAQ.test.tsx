import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LanguageProvider } from '@/lib/LanguageContext'
import FAQ from '../FAQ'

function renderFAQ() {
  return render(
    <LanguageProvider>
      <FAQ />
    </LanguageProvider>,
  )
}

describe('FAQ', () => {
  it('renders all question buttons in Turkish by default', () => {
    renderFAQ()
    expect(
      screen.getByRole('button', { name: /Kayıt için önceden niteliklere/ }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /uluslararası alanda tanınıyor/ }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /Kursların tamamlanması/ }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /Mali destek/ }),
    ).toBeInTheDocument()
  })

  it('all questions start collapsed (aria-expanded false)', () => {
    renderFAQ()
    const buttons = screen.getAllByRole('button')
    buttons.forEach((btn) => expect(btn).toHaveAttribute('aria-expanded', 'false'))
  })

  it('expands a question when clicked (aria-expanded true)', async () => {
    const user = userEvent.setup()
    renderFAQ()
    const firstButton = screen.getByRole('button', { name: /Kayıt için önceden niteliklere/ })
    await user.click(firstButton)
    expect(firstButton).toHaveAttribute('aria-expanded', 'true')
  })

  it('collapses an open question when clicked again', async () => {
    const user = userEvent.setup()
    renderFAQ()
    const firstButton = screen.getByRole('button', { name: /Kayıt için önceden niteliklere/ })
    await user.click(firstButton)
    await user.click(firstButton)
    expect(firstButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('closing one question does not expand another', async () => {
    const user = userEvent.setup()
    renderFAQ()
    const first = screen.getByRole('button', { name: /Kayıt için önceden niteliklere/ })
    const second = screen.getByRole('button', { name: /uluslararası alanda tanınıyor/ })
    await user.click(first)
    await user.click(second)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(second).toHaveAttribute('aria-expanded', 'true')
  })
})
