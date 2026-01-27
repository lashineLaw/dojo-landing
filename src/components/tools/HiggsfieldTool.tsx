import { Card, CardDescription } from '@/components/ui/card'
import { Sparkle } from '@phosphor-icons/react'

export function HiggsfieldTool() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Higgsfield</h2>
        <p className="text-muted-foreground text-sm">
          AI-powered video enhancement and generation
        </p>
      </div>

      <Card className="p-12 text-center border-dashed">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
            <Sparkle className="w-8 h-8 text-accent" weight="fill" />
          </div>
          <div>
            <h3 className="font-semibold mb-2">Higgsfield Integration</h3>
            <CardDescription className="max-w-md">
              AI video enhancement tools will be available here. Connect your Higgsfield account to access advanced video generation and editing capabilities.
            </CardDescription>
          </div>
        </div>
      </Card>
    </div>
  )
}
