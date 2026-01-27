import { useState } from 'react'
import { ToolName } from '@/lib/types'
import { Sidebar } from '@/components/Sidebar'
import { HomeTool } from '@/components/tools/HomeTool'
import { SearchTool } from '@/components/tools/SearchTool'
import { ScriptTool } from '@/components/tools/ScriptTool'
import { StoryboardTool } from '@/components/tools/StoryboardTool'
import { GenerateTool } from '@/components/tools/GenerateTool'
import { TimelineTool } from '@/components/tools/TimelineTool'
import { MusicTool } from '@/components/tools/MusicTool'
import { BrandConnectTool } from '@/components/tools/BrandConnectTool'
import { CommunityTool } from '@/components/tools/CommunityTool'
import { AttributionTool } from '@/components/tools/AttributionTool'
import { ResearchTool } from '@/components/tools/ResearchTool'
import { CloneTool } from '@/components/tools/CloneTool'
import { PlaceholderTool } from '@/components/tools/PlaceholderTool'
import { DojoFloatingModal } from '@/components/DojoFloatingModal'
import { Toaster } from '@/components/ui/sonner'

function App() {
  const [activeTool, setActiveTool] = useState<ToolName>('home')
  const [dojoTab, setDojoTab] = useState<'overview' | 'dojo'>('overview')

  const handleOpenFullDojo = () => {
    setActiveTool('home')
    setDojoTab('dojo')
  }

  const renderTool = () => {
    switch (activeTool) {
      case 'home':
        return <HomeTool onNavigate={setActiveTool} activeTab={dojoTab} onTabChange={setDojoTab} />
      case 'search':
        return <SearchTool />
      case 'projects':
        return <PlaceholderTool title="Projects" description="Manage your creative projects" />
      case 'smart-assets':
        return <PlaceholderTool title="Smart Assets" description="AI-powered asset management" />
      case 'products':
        return <PlaceholderTool title="Products" description="Manage your product catalog" />
      case 'script':
        return <ScriptTool />
      case 'storyboard':
        return <StoryboardTool />
      case 'timeline':
        return <TimelineTool />
      case 'generate':
        return <GenerateTool />
      case 'clone':
        return <CloneTool />
      case 'music':
        return <MusicTool />
      case 'brand-connect':
        return <BrandConnectTool />
      case 'community':
        return <CommunityTool />
      case 'attribution':
        return <AttributionTool />
      case 'research':
        return <ResearchTool />
      default:
        return <HomeTool onNavigate={setActiveTool} activeTab={dojoTab} onTabChange={setDojoTab} />
    }
  }

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar activeTool={activeTool} onToolChange={setActiveTool} />
      
      <main className="flex-1 overflow-y-auto">
        {activeTool === 'home' ? (
          renderTool()
        ) : (
          <div className="container mx-auto px-6 py-8 max-w-7xl">
            {renderTool()}
          </div>
        )}
      </main>

      <DojoFloatingModal onNavigate={setActiveTool} onOpenFullDojo={handleOpenFullDojo} />
      
      <Toaster />
    </div>
  )
}

export default App
