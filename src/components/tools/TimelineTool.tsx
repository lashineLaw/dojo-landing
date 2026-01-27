import { Card, CardDescription } from '@/components/ui/card'
import { Timer } from '@phosphor-icons/react'

export function TimelineTool() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Timeline</h2>
        <p className="text-muted-foreground text-sm">
          Edit and arrange your video content
        </p>
      </div>

      <Card className="p-12 text-center border-dashed">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
            <Timer className="w-8 h-8 text-accent" weight="fill" />
          </div>
          <div>
            <h3 className="font-semibold mb-2">Timeline Editor</h3>
            <CardDescription className="max-w-md">
              Arrange clips, add transitions, and fine-tune your video timeline with precision editing tools.
            </CardDescription>
          </div>
        </div>
      </Card>
    </div>
  )
}
