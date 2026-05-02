interface CardProps {
  children: React.ReactNode
  accentTop?: boolean
  elevated?: boolean
  hoverEffect?: boolean
  className?: string
}

export default function Card({
  children,
  accentTop = false,
  elevated = false,
  hoverEffect = false,
  className = '',
}: CardProps) {
  return (
    <div
      className={`
        rounded-lg border border-border bg-card p-8
        ${accentTop ? 'border-t-2 border-t-accent' : ''}
        ${elevated ? 'shadow-lg' : 'shadow-sm'}
        ${hoverEffect ? 'transition-all duration-200 ease-out hover:shadow-md hover:border-border-hover hover:bg-muted/30' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
