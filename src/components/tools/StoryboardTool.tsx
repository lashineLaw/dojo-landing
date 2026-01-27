import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Storyboard, StoryboardScene } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Plus, Trash } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

export function StoryboardTool() {
  const [storyboards, setStoryboards] = useKV<Storyboard[]>('storyboards', [])
  const [editingBoard, setEditingBoard] = useState<Storyboard | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [newTitle, setNewTitle] = useState('')

  const safeStoryboards = storyboards || []

  const handleCreate = () => {
    if (!newTitle.trim()) {
      toast.error('Please enter a storyboard title')
      return
    }

    const storyboard: Storyboard = {
      id: Date.now().toString(),
      title: newTitle,
      scenes: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    }

    setStoryboards((current) => [storyboard, ...(current || [])])
    setNewTitle('')
    setIsCreating(false)
    setEditingBoard(storyboard)
    toast.success('Storyboard created')
  }

  const handleAddScene = () => {
    if (!editingBoard) return

    const newScene: StoryboardScene = {
      id: Date.now().toString(),
      sceneNumber: (editingBoard.scenes || []).length + 1,
      description: '',
      shotType: 'Medium Shot',
      notes: ''
    }

    setEditingBoard({
      ...editingBoard,
      scenes: [...(editingBoard.scenes || []), newScene]
    })
  }

  const handleUpdateScene = (sceneId: string, updates: Partial<StoryboardScene>) => {
    if (!editingBoard) return

    setEditingBoard({
      ...editingBoard,
      scenes: editingBoard.scenes.map(s => s.id === sceneId ? { ...s, ...updates } : s)
    })
  }

  const handleDeleteScene = (sceneId: string) => {
    if (!editingBoard) return

    setEditingBoard({
      ...editingBoard,
      scenes: editingBoard.scenes.filter(s => s.id !== sceneId)
    })
  }

  const handleSave = () => {
    if (!editingBoard) return

    setStoryboards((current) =>
      (current || []).map(s => s.id === editingBoard.id ? { ...editingBoard, updatedAt: Date.now() } : s)
    )
    setEditingBoard(null)
    toast.success('Storyboard saved')
  }

  const handleDelete = (id: string) => {
    setStoryboards((current) => (current || []).filter(s => s.id !== id))
    toast.success('Storyboard deleted')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Storyboarding</h2>
          <p className="text-muted-foreground text-sm">
            Plan your video shot-by-shot with visual storyboards
          </p>
        </div>
        <Button onClick={() => setIsCreating(true)} className="accent-glow-hover">
          <Plus className="w-4 h-4 mr-2" />
          New Storyboard
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {safeStoryboards.map((board) => (
          <Card key={board.id} className="hover:border-accent/50 transition-all cursor-pointer group">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-base">{board.title}</CardTitle>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setEditingBoard(board)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(board.id)}
                  >
                    <Trash className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {board.scenes.length} scenes
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {safeStoryboards.length === 0 && (
        <Card className="p-12 text-center">
          <CardDescription>
            No storyboards yet. Create one to start planning your shots!
          </CardDescription>
        </Card>
      )}

      <Dialog open={isCreating} onOpenChange={setIsCreating}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Storyboard</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Storyboard title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <div className="flex gap-2">
              <Button onClick={handleCreate} className="flex-1">Create</Button>
              <Button onClick={() => setIsCreating(false)} variant="outline">Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editingBoard} onOpenChange={() => handleSave()}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingBoard?.title}</DialogTitle>
          </DialogHeader>

          {editingBoard && (
            <div className="space-y-4">
              <Button onClick={handleAddScene} variant="outline" className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Add Scene
              </Button>

              <div className="space-y-4">
                {editingBoard.scenes.map((scene, index) => (
                  <Card key={scene.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-sm">Scene {index + 1}</CardTitle>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDeleteScene(scene.id)}
                        >
                          <Trash className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <label className="text-xs font-medium mb-1 block">Shot Type</label>
                        <Input
                          placeholder="e.g., Close-up, Wide shot..."
                          value={scene.shotType}
                          onChange={(e) => handleUpdateScene(scene.id, { shotType: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium mb-1 block">Description</label>
                        <Textarea
                          placeholder="Describe what happens in this scene..."
                          value={scene.description}
                          onChange={(e) => handleUpdateScene(scene.id, { description: e.target.value })}
                          rows={2}
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium mb-1 block">Notes</label>
                        <Input
                          placeholder="Additional notes..."
                          value={scene.notes || ''}
                          onChange={(e) => handleUpdateScene(scene.id, { notes: e.target.value })}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Button onClick={handleSave} className="w-full accent-glow-hover">
                Save Storyboard
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
