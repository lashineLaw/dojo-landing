import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { EditingProject } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Plus, Trash } from '@phosphor-icons/react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'

export function EditingTool() {
  const [projects, setProjects] = useKV<EditingProject[]>('editing-projects', [])
  const [isCreating, setIsCreating] = useState(false)
  const [newTitle, setNewTitle] = useState('')

  const safeProjects = projects || []

  const handleCreate = () => {
    if (!newTitle.trim()) {
      toast.error('Please enter a project title')
      return
    }

    const project: EditingProject = {
      id: Date.now().toString(),
      title: newTitle,
      status: 'not-started',
      assets: [],
      revisionNotes: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    }

    setProjects((current) => [project, ...(current || [])])
    setNewTitle('')
    setIsCreating(false)
    toast.success('Editing project created')
  }

  const handleUpdateStatus = (id: string, status: EditingProject['status']) => {
    setProjects((current) =>
      (current || []).map(p => p.id === id ? { ...p, status, updatedAt: Date.now() } : p)
    )
    toast.success('Status updated')
  }

  const handleDelete = (id: string) => {
    setProjects((current) => (current || []).filter(p => p.id !== id))
    toast.success('Project deleted')
  }

  const getProgress = (status: EditingProject['status']) => {
    switch (status) {
      case 'not-started': return 0
      case 'in-progress': return 50
      case 'review': return 75
      case 'complete': return 100
      default: return 0
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Editing</h2>
          <p className="text-muted-foreground text-sm">
            Manage post-production projects and track editing progress
          </p>
        </div>
        <Button onClick={() => setIsCreating(true)} className="accent-glow-hover">
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {safeProjects.map((project) => (
          <Card key={project.id} className="hover:border-accent/50 transition-all">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-base mb-2">{project.title}</CardTitle>
                  <Badge variant={project.status === 'complete' ? 'default' : 'secondary'}>
                    {project.status.replace('-', ' ')}
                  </Badge>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDelete(project.id)}
                >
                  <Trash className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{getProgress(project.status)}%</span>
                </div>
                <Progress value={getProgress(project.status)} className="h-2" />
              </div>
              <Select
                value={project.status}
                onValueChange={(value: any) => handleUpdateStatus(project.id, value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="not-started">Not Started</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="review">Review</SelectItem>
                  <SelectItem value="complete">Complete</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        ))}
      </div>

      {safeProjects.length === 0 && (
        <Card className="p-12 text-center">
          <CardDescription>
            No editing projects yet. Create one to start tracking progress!
          </CardDescription>
        </Card>
      )}

      {isCreating && (
        <Card className="p-6">
          <div className="space-y-4">
            <Input
              placeholder="Project title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <div className="flex gap-2">
              <Button onClick={handleCreate} className="flex-1">Create</Button>
              <Button onClick={() => setIsCreating(false)} variant="outline">Cancel</Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
