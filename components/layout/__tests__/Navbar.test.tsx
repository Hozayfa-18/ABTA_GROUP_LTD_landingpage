import { render, screen, fireEvent } from '@testing-library/react'
import { LanguageProvider } from '@/lib/LanguageContext'
import Navbar from '@/components/layout/Navbar'

function renderNavbar() {
  return render(
    <LanguageProvider>
      <Navbar />
    </LanguageProvider>,
  )
}

describe('Navbar', () => {
  it('renders Turkish navigation text by default', () => {
    renderNavbar()
    expect(screen.getByText('Programlar')).toBeInTheDocument()
    expect(screen.getByText('Hakkımızda')).toBeInTheDocument()
    expect(screen.getByText('SSS')).toBeInTheDocument()
    expect(screen.getByText('İletişim')).toBeInTheDocument()
  })

  it('renders EN and TR toggle buttons', () => {
    renderNavbar()
    expect(screen.getByRole('button', { name: 'EN' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'TR' })).toBeInTheDocument()
  })

  it('switches to English when EN is clicked', () => {
    renderNavbar()
    fireEvent.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByText('Programs')).toBeInTheDocument()
    expect(screen.getByText('About')).toBeInTheDocument()
  })

  it('switches back to Turkish when TR is clicked', () => {
    renderNavbar()
    fireEvent.click(screen.getByRole('button', { name: 'EN' }))
    fireEvent.click(screen.getByRole('button', { name: 'TR' }))
    expect(screen.getByText('Programlar')).toBeInTheDocument()
  })
})
