import { Card, CardDescription } from '@/components/ui/card'
import { MagnifyingGlassPlus, TrendUp, ChartLineUp } from '@phosphor-icons/react'

export function ResearchTool() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Research</h2>
        <p className="text-muted-foreground text-sm">
          Market trends, competitor analysis, and creative insights
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
              <TrendUp className="w-6 h-6 text-accent" weight="fill" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Market Trend Analysis</h3>
              <CardDescription>
                Stay ahead with up-to-date industry and creative trends.
              </CardDescription>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
              <ChartLineUp className="w-6 h-6 text-accent" weight="fill" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Competitor Tracker</h3>
              <CardDescription>
                Monitor your competitors' ad strategies in real time.
              </CardDescription>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-12 text-center border-dashed">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
            <MagnifyingGlassPlus className="w-8 h-8 text-accent" weight="fill" />
          </div>
          <div>
            <h3 className="font-semibold mb-2">Research Dashboard</h3>
            <CardDescription className="max-w-md">
              Comprehensive research tools combining market trends, competitor tracking, and creative insights all in one place.
            </CardDescription>
          </div>
        </div>
      </Card>
    </div>
  )
}
