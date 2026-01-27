import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScriptChat } from '@/components/script/ScriptChat'
import { ResearchDashboard } from '@/components/script/ResearchDashboard'
import { ScriptLibrary } from '@/components/script/ScriptLibrary'

export function ScriptTool() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Script Tool</h2>
        <p className="text-muted-foreground text-sm">
          AI-powered script creation with chat, voice mode, and research tools
        </p>
      </div>

      <Tabs defaultValue="chat" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="chat">Chat & Create</TabsTrigger>
          <TabsTrigger value="research">Research</TabsTrigger>
          <TabsTrigger value="library">Script Library</TabsTrigger>
        </TabsList>

        <TabsContent value="chat" className="mt-6">
          <ScriptChat />
        </TabsContent>

        <TabsContent value="research" className="mt-6">
          <ResearchDashboard />
        </TabsContent>

        <TabsContent value="library" className="mt-6">
          <ScriptLibrary />
        </TabsContent>
      </Tabs>
    </div>
  )
}
