import { Card } from '@/components/ui/card'
import { Lightbulb } from '@phosphor-icons/react'

interface PlaceholderToolProps {
  title: string
  description: string
}

export function PlaceholderTool({ title, description }: PlaceholderToolProps) {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="p-12 max-w-md text-center bg-card border-border">
        <Lightbulb className="w-16 h-16 mx-auto mb-4 text-accent" weight="duotone" />
        <h2 className="text-2xl font-bold mb-2 text-foreground">{title}</h2>
        <p className="text-muted-foreground">{description}</p>
        <p className="text-sm text-muted-foreground mt-4">Coming soon...</p>
      </Card>
    </div>
  )
}
