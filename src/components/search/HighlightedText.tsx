import { useMemo } from 'react'
import { HighlightedField } from '@/lib/search'

interface HighlightedTextProps {
  field: HighlightedField
  maxLength?: number
  className?: string
}

export function HighlightedText({ field, maxLength = 200, className = '' }: HighlightedTextProps) {
  const highlighted = useMemo(() => {
    if (!field.matches.length) {
      return <span className={className}>{field.value}</span>
    }

    const parts: React.ReactElement[] = []
    let lastIndex = 0
    let displayedLength = 0

    const truncate = maxLength < field.value.length

    field.matches.forEach((match, idx) => {
      if (truncate && displayedLength >= maxLength) return

      if (lastIndex < match.start) {
        const normalText = field.value.substring(lastIndex, match.start)
        const remaining = maxLength - displayedLength
        const textToShow = truncate && normalText.length > remaining 
          ? normalText.substring(0, remaining) + '...'
          : normalText
        
        parts.push(
          <span key={`normal-${idx}`} className={className}>
            {textToShow}
          </span>
        )
        displayedLength += textToShow.length
      }

      if (!truncate || displayedLength < maxLength) {
        const highlightText = field.value.substring(match.start, match.end)
        parts.push(
          <mark
            key={`highlight-${idx}`}
            className="bg-accent/40 text-accent-foreground font-medium px-0.5 rounded"
          >
            {highlightText}
          </mark>
        )
        displayedLength += highlightText.length
      }

      lastIndex = match.end
    })

    if (lastIndex < field.value.length && (!truncate || displayedLength < maxLength)) {
      const normalText = field.value.substring(lastIndex)
      const remaining = maxLength - displayedLength
      const textToShow = truncate && normalText.length > remaining
        ? normalText.substring(0, remaining) + '...'
        : normalText

      parts.push(
        <span key="final" className={className}>
          {textToShow}
        </span>
      )
    }

    return <>{parts}</>
  }, [field, maxLength, className])

  return <>{highlighted}</>
}
