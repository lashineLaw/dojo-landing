import { ToolName } from '@/lib/types'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  House,
  MagnifyingGlass,
  FolderOpen,
  Sparkle,
  Package,
  FileText, 
  Images, 
  Timer, 
  Waveform, 
  MusicNotes, 
  Handshake, 
  Users, 
  ChartBar,
  MagnifyingGlassPlus,
  UserCircle
} from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface SidebarProps {
  activeTool: ToolName
  onToolChange: (tool: ToolName) => void
}

interface ToolItem {
  id: ToolName
  label: string
  icon: React.ComponentType<{ className?: string; weight?: string }>
}

interface ToolSection {
  title?: string
  items: ToolItem[]
}

const toolSections: ToolSection[] = [
  {
    items: [
      { id: 'home', label: 'Home', icon: House },
      { id: 'search', label: 'Search', icon: MagnifyingGlass },
    ]
  },
  {
    title: 'Projects',
    items: [
      { id: 'projects', label: 'Projects', icon: FolderOpen },
    ]
  },
  {
    title: 'Create Assets',
    items: [
      { id: 'generate', label: 'Generate', icon: Waveform },
      { id: 'clone', label: 'My Clone', icon: UserCircle },
      { id: 'music', label: 'Music', icon: MusicNotes },
    ]
  },
  {
    title: 'Manage Assets',
    items: [
      { id: 'smart-assets', label: 'Smart Assets', icon: Sparkle },
      { id: 'products', label: 'Products', icon: Package },
    ]
  },
  {
    title: 'Studio',
    items: [
      { id: 'script', label: 'Script', icon: FileText },
      { id: 'storyboard', label: 'Storyboarding', icon: Images },
      { id: 'timeline', label: 'Timeline', icon: Timer },
    ]
  },
  {
    title: 'Connect',
    items: [
      { id: 'brand-connect', label: 'Brands', icon: Handshake },
      { id: 'community', label: 'Community', icon: Users },
      { id: 'attribution', label: 'Attribution', icon: ChartBar },
    ]
  },
  {
    title: 'Research',
    items: [
      { id: 'research', label: 'Research', icon: MagnifyingGlassPlus },
    ]
  }
]

export function Sidebar({ activeTool, onToolChange }: SidebarProps) {
  return (
    <aside className="w-64 sidebar-gradient border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-xl font-bold text-foreground tracking-tight">Creator Studio</h1>
        <p className="text-xs text-muted-foreground mt-1">Professional Suite</p>
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-6">
          {toolSections.map((section, sectionIdx) => (
            <div key={sectionIdx}>
              {section.title && (
                <h3 className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {section.title}
                </h3>
              )}
              <div className="space-y-1">
                {section.items.map((tool) => {
                  const Icon = tool.icon
                  const isActive = activeTool === tool.id
                  
                  return (
                    <button
                      key={tool.id}
                      onClick={() => onToolChange(tool.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200",
                        isActive 
                          ? "bg-accent/20 text-accent border-l-2 border-accent pl-[10px]" 
                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      )}
                    >
                      <Icon className="w-5 h-5" weight={isActive ? "fill" : "regular"} />
                      <span className="text-sm font-medium">{tool.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>
      </ScrollArea>

      <div className="p-4 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          v1.0.0
        </p>
      </div>
    </aside>
  )
}
