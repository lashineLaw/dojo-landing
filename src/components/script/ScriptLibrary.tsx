import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Script } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { MagnifyingGlass, Plus, Sparkle, Trash, Pencil, FileText } from '@phosphor-icons/react'
import { toast } from 'sonner'

export function ScriptLibrary() {
  const [scripts, setScripts] = useKV<Script[]>('scripts', [])
  const [searchQuery, setSearchQuery] = useState('')
  const [isCreating, setIsCreating] = useState(false)
  const [editingScript, setEditingScript] = useState<Script | null>(null)
  const [newScript, setNewScript] = useState({ title: '', content: '', hook: '', cta: '' })
  const [isGenerating, setIsGenerating] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const safeScripts = scripts || []

  const handleCreateScript = () => {
    if (!newScript.title.trim()) {
      toast.error('Please enter a script title')
      return
    }

    const script: Script = {
      id: Date.now().toString(),
      title: newScript.title,
      content: newScript.content,
      hook: newScript.hook,
      cta: newScript.cta,
      status: 'draft',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      tiktokResearch: []
    }

    setScripts((current) => [script, ...(current || [])])
    setNewScript({ title: '', content: '', hook: '', cta: '' })
    setIsCreating(false)
    toast.success('Script created successfully')
  }

  const handleGenerateScript = async () => {
    if (!newScript.title.trim()) {
      toast.error('Please enter a script topic or title')
      return
    }

    setIsGenerating(true)
    try {
      const topic = newScript.title
      const promptText = `Generate a compelling video script for: ${topic}

Please create:
1. A hook (first 3 seconds to grab attention)
2. Main content (body of the script)
3. A strong call-to-action (CTA)

Format the response as JSON with properties: hook, content, cta`

      const response = await spark.llm(promptText, 'gpt-4o-mini', true)
      const generated = JSON.parse(response)

      setNewScript({
        ...newScript,
        hook: generated.hook || '',
        content: generated.content || '',
        cta: generated.cta || ''
      })

      toast.success('Script generated successfully!')
    } catch (error) {
      toast.error('Failed to generate script. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleUpdateScript = () => {
    if (!editingScript) return

    setScripts((current) =>
      (current || []).map((s) =>
        s.id === editingScript.id
          ? { ...editingScript, updatedAt: Date.now() }
          : s
      )
    )
    setEditingScript(null)
    toast.success('Script updated successfully')
  }

  const handleDeleteScript = (id: string) => {
    setScripts((current) => (current || []).filter((s) => s.id !== id))
    toast.success('Script deleted')
  }

  const filteredScripts = safeScripts.filter((script) => {
    const matchesSearch = searchQuery === '' ||
      script.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      script.content.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === 'all' || script.status === filterStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div className="flex gap-4 items-center">
        <div className="relative flex-1">
          <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search scripts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="ready">Ready</SelectItem>
            <SelectItem value="published">Published</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={() => setIsCreating(true)} className="accent-glow-hover">
          <Plus className="w-4 h-4 mr-2" />
          New Script
        </Button>
      </div>

      {filteredScripts.length === 0 ? (
        <Card className="p-12 text-center">
          <FileText className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Scripts Found</h3>
          <CardDescription className="max-w-md mx-auto mb-4">
            {searchQuery || filterStatus !== 'all'
              ? 'Try adjusting your search or filters'
              : 'Create your first script to get started!'}
          </CardDescription>
          {!searchQuery && filterStatus === 'all' && (
            <Button onClick={() => setIsCreating(true)} className="accent-glow-hover">
              <Plus className="w-4 h-4 mr-2" />
              Create First Script
            </Button>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredScripts.map((script) => (
            <Card key={script.id} className="hover:border-accent/50 transition-all cursor-pointer group">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-base mb-1">{script.title}</CardTitle>
                    <Badge variant={script.status === 'published' ? 'default' : 'secondary'}>
                      {script.status}
                    </Badge>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setEditingScript(script)}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDeleteScript(script.id)}
                    >
                      <Trash className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {script.content || 'No content yet'}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Updated {new Date(script.updatedAt).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={isCreating} onOpenChange={setIsCreating}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Script</DialogTitle>
            <DialogDescription>
              Generate a script with AI or write your own
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Script Title / Topic</label>
              <Input
                placeholder="e.g., How to grow on TikTok in 2024"
                value={newScript.title}
                onChange={(e) => setNewScript({ ...newScript, title: e.target.value })}
              />
            </div>

            <Button
              onClick={handleGenerateScript}
              disabled={isGenerating}
              variant="outline"
              className="w-full"
            >
              <Sparkle className="w-4 h-4 mr-2" />
              {isGenerating ? 'Generating...' : 'Generate Script with AI'}
            </Button>

            <div>
              <label className="text-sm font-medium mb-2 block">Hook (First 3 seconds)</label>
              <Textarea
                placeholder="Attention-grabbing opening..."
                value={newScript.hook}
                onChange={(e) => setNewScript({ ...newScript, hook: e.target.value })}
                rows={2}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Main Content</label>
              <Textarea
                placeholder="Main script content..."
                value={newScript.content}
                onChange={(e) => setNewScript({ ...newScript, content: e.target.value })}
                rows={8}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Call to Action</label>
              <Textarea
                placeholder="Ending CTA..."
                value={newScript.cta}
                onChange={(e) => setNewScript({ ...newScript, cta: e.target.value })}
                rows={2}
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button onClick={handleCreateScript} className="flex-1 accent-glow-hover">
                Create Script
              </Button>
              <Button onClick={() => setIsCreating(false)} variant="outline">
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editingScript} onOpenChange={() => setEditingScript(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Script</DialogTitle>
            <DialogDescription>
              Update your script details
            </DialogDescription>
          </DialogHeader>

          {editingScript && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Title</label>
                <Input
                  value={editingScript.title}
                  onChange={(e) => setEditingScript({ ...editingScript, title: e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Status</label>
                <Select
                  value={editingScript.status}
                  onValueChange={(value: any) => setEditingScript({ ...editingScript, status: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="ready">Ready</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Hook</label>
                <Textarea
                  value={editingScript.hook || ''}
                  onChange={(e) => setEditingScript({ ...editingScript, hook: e.target.value })}
                  rows={2}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Content</label>
                <Textarea
                  value={editingScript.content}
                  onChange={(e) => setEditingScript({ ...editingScript, content: e.target.value })}
                  rows={10}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">CTA</label>
                <Textarea
                  value={editingScript.cta || ''}
                  onChange={(e) => setEditingScript({ ...editingScript, cta: e.target.value })}
                  rows={2}
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={handleUpdateScript} className="flex-1 accent-glow-hover">
                  Save Changes
                </Button>
                <Button onClick={() => setEditingScript(null)} variant="outline">
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
