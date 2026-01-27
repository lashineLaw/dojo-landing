import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  UserCircle, 
  Plus,
  Video,
  Microphone,
  Sparkle,
  CheckCircle,
  Clock,
  Play,
  ChartLine,
  Flask
} from '@phosphor-icons/react'
import { Clone } from '@/lib/types'
import { CloneTrainingWizard } from '@/components/clone/CloneTrainingWizard'
import { CloneManagement } from '@/components/clone/CloneManagement'
import { CloneGeneration } from '@/components/clone/CloneGeneration'
import { CloneLicensing } from '@/components/clone/CloneLicensing'
import { CloneAnalyticsDashboard } from '@/components/clone/CloneAnalyticsDashboard'
import { generateSampleClones } from '@/lib/analyticsGenerator'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

export function CloneTool() {
  const [clones, setClones] = useKV<Clone[]>('user-clones', [])
  const [activeTab, setActiveTab] = useState('overview')
  const [showTrainingWizard, setShowTrainingWizard] = useState(false)
  const [selectedClone, setSelectedClone] = useState<Clone | null>(null)

  const safeClones = clones || []
  const activeClones = safeClones.filter(c => c.status === 'active')
  const trainingClones = safeClones.filter(c => c.status === 'training' || c.status === 'reviewing')
  const totalVideosGenerated = safeClones.reduce((sum, c) => sum + c.analytics.totalVideosGenerated, 0)
  const totalLicensingRevenue = safeClones.reduce((sum, c) => sum + c.analytics.licensingRevenue, 0)

  const handleStartTraining = () => {
    setShowTrainingWizard(true)
  }

  const handleCloneCreated = (clone: Clone) => {
    setClones((current) => [...(current || []), clone])
    setShowTrainingWizard(false)
    setActiveTab('manage')
  }

  const handleGenerateSampleData = () => {
    const sampleClones = generateSampleClones(2)
    setClones((current) => [...(current || []), ...sampleClones])
    toast.success('Sample clones generated with analytics data!')
    setActiveTab('overview')
  }

  if (showTrainingWizard) {
    return (
      <CloneTrainingWizard 
        onComplete={handleCloneCreated}
        onCancel={() => setShowTrainingWizard(false)}
      />
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold mb-2">My Clone</h2>
          <p className="text-muted-foreground text-sm">
            Train AI clones of yourself and scale your content production 10-50x
          </p>
        </div>
        <div className="flex gap-2">
          {safeClones.length === 0 && (
            <Button onClick={handleGenerateSampleData} variant="outline" className="min-w-[180px]">
              <Flask className="w-4 h-4 mr-2" />
              Generate Sample Data
            </Button>
          )}
          {safeClones.length > 0 && (
            <Button onClick={handleStartTraining} className="min-w-[180px]">
              <Plus className="w-4 h-4 mr-2" />
              Train New Clone
            </Button>
          )}
        </div>
      </div>

      {safeClones.length === 0 ? (
        <Card className="border-2 border-dashed border-accent/30">
          <CardContent className="p-12">
            <div className="flex flex-col items-center gap-6 text-center max-w-2xl mx-auto">
              <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center">
                <UserCircle className="w-12 h-12 text-accent" weight="fill" />
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl font-bold">Create Your AI Clone</h3>
                <p className="text-muted-foreground text-base">
                  Train an AI avatar using your videos and voice to create unlimited content without filming
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 w-full mt-4">
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <Video className="w-8 h-8 text-accent" weight="fill" />
                  <p className="font-semibold text-sm">5-20 Videos</p>
                  <p className="text-xs text-muted-foreground">Upload training footage</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <Microphone className="w-8 h-8 text-accent" weight="fill" />
                  <p className="font-semibold text-sm">10-30 Minutes</p>
                  <p className="text-xs text-muted-foreground">Voice samples</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <Clock className="w-8 h-8 text-accent" weight="fill" />
                  <p className="font-semibold text-sm">2-4 Hours</p>
                  <p className="text-xs text-muted-foreground">Training time</p>
                </div>
              </div>

              <div className="bg-accent/5 border border-accent/30 rounded-lg p-4 w-full">
                <div className="flex items-start gap-3">
                  <Sparkle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" weight="fill" />
                  <div className="space-y-2 text-left flex-1">
                    <p className="font-semibold text-sm">What you can do with your clone:</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" weight="fill" />
                        Generate 10-50+ videos per day from scripts
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" weight="fill" />
                        Create content while you sleep or focus on other tasks
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" weight="fill" />
                        License your clone for brand partnerships
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" weight="fill" />
                        Track all content created by your clone with analytics
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <Button onClick={handleStartTraining} size="lg" className="min-w-[200px]">
                <Plus className="w-5 h-5 mr-2" />
                Start Training My Clone
              </Button>

              <p className="text-xs text-muted-foreground">
                Training requires identity verification and consent agreement
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active Clones</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{activeClones.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">In Training</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{trainingClones.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Videos Generated</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{totalVideosGenerated}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Licensing Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">${totalLicensingRevenue.toLocaleString()}</p>
              </CardContent>
            </Card>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">
                <UserCircle className="w-4 h-4 mr-2" weight="fill" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="generate">
                <Play className="w-4 h-4 mr-2" weight="fill" />
                Generate
              </TabsTrigger>
              <TabsTrigger value="manage">
                <Video className="w-4 h-4 mr-2" weight="fill" />
                Manage Clones
              </TabsTrigger>
              <TabsTrigger value="licensing">
                <ChartLine className="w-4 h-4 mr-2" />
                Licensing
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <CloneAnalyticsDashboard clones={safeClones} />
            </TabsContent>

            <TabsContent value="generate" className="mt-6">
              <CloneGeneration 
                clones={activeClones}
                onSelectClone={setSelectedClone}
              />
            </TabsContent>

            <TabsContent value="manage" className="mt-6">
              <CloneManagement 
                clones={safeClones}
                onUpdateClones={setClones}
              />
            </TabsContent>

            <TabsContent value="licensing" className="mt-6">
              <CloneLicensing clones={safeClones.filter(c => c.isLicensable)} />
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  )
}
