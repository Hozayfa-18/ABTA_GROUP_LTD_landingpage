import { render, screen, fireEvent } from '@testing-library/react'
import { LanguageProvider, useLanguage } from '@/lib/LanguageContext'

function TestConsumer() {
  const { locale, toggle } = useLanguage()
  return (
    <>
      <span data-testid="locale">{locale}</span>
      <button onClick={() => toggle('en')}>Switch EN</button>
      <button onClick={() => toggle('tr')}>Switch TR</button>
    </>
  )
}

describe('LanguageContext', () => {
  it('defaults to Turkish', () => {
    render(
      <LanguageProvider>
        <TestConsumer />
      </LanguageProvider>,
    )
    expect(screen.getByTestId('locale')).toHaveTextContent('tr')
  })

  it('toggles to English', () => {
    render(
      <LanguageProvider>
        <TestConsumer />
      </LanguageProvider>,
    )
    fireEvent.click(screen.getByText('Switch EN'))
    expect(screen.getByTestId('locale')).toHaveTextContent('en')
  })

  it('toggles back to Turkish', () => {
    render(
      <LanguageProvider>
        <TestConsumer />
      </LanguageProvider>,
    )
    fireEvent.click(screen.getByText('Switch EN'))
    fireEvent.click(screen.getByText('Switch TR'))
    expect(screen.getByTestId('locale')).toHaveTextContent('tr')
  })

  it('throws when used outside LanguageProvider', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<TestConsumer />)).toThrow(
      'useLanguage must be used inside LanguageProvider',
    )
    spy.mockRestore()
  })
})
