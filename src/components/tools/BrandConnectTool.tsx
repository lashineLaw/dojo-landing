import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { BrandPartnership } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Plus, Trash, TrendUp } from '@phosphor-icons/react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from 'sonner'

export function BrandConnectTool() {
  const [partnerships, setPartnerships] = useKV<BrandPartnership[]>('brand-partnerships', [])
  const [isCreating, setIsCreating] = useState(false)
  const [newPartnership, setNewPartnership] = useState({
    brandName: '',
    description: '',
    dealValue: '',
  })

  const safePartnerships = partnerships || []

  const handleCreate = () => {
    if (!newPartnership.brandName.trim()) {
      toast.error('Please enter a brand name')
      return
    }

    const partnership: BrandPartnership = {
      id: Date.now().toString(),
      brandName: newPartnership.brandName,
      status: 'opportunity',
      description: newPartnership.description,
      dealValue: newPartnership.dealValue ? parseFloat(newPartnership.dealValue) : undefined,
      requirements: [],
      deliverables: [],
      createdAt: Date.now()
    }

    setPartnerships((current) => [partnership, ...(current || [])])
    setNewPartnership({ brandName: '', description: '', dealValue: '' })
    setIsCreating(false)
    toast.success('Partnership opportunity added')
  }

  const handleUpdateStatus = (id: string, status: BrandPartnership['status']) => {
    setPartnerships((current) =>
      (current || []).map(p => p.id === id ? { ...p, status } : p)
    )
    toast.success('Status updated')
  }

  const handleDelete = (id: string) => {
    setPartnerships((current) => (current || []).filter(p => p.id !== id))
    toast.success('Partnership deleted')
  }

  const getStatusColor = (status: BrandPartnership['status']) => {
    switch (status) {
      case 'opportunity': return 'secondary'
      case 'applied': return 'outline'
      case 'negotiating': return 'outline'
      case 'active': return 'default'
      case 'completed': return 'secondary'
      default: return 'secondary'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Brands</h2>
        <p className="text-muted-foreground text-sm">
          Brand partnerships and market trends
        </p>
      </div>

      <Tabs defaultValue="partnerships" className="w-full">
        <TabsList>
          <TabsTrigger value="partnerships">Partnerships</TabsTrigger>
          <TabsTrigger value="trends">Market Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="partnerships" className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Manage brand partnerships and sponsorship opportunities
            </p>
            <Button onClick={() => setIsCreating(true)} className="accent-glow-hover">
              <Plus className="w-4 h-4 mr-2" />
              Add Partnership
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {safePartnerships.map((partnership) => (
              <Card key={partnership.id} className="hover:border-accent/50 transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-base mb-2">{partnership.brandName}</CardTitle>
                      <Badge variant={getStatusColor(partnership.status)}>
                        {partnership.status}
                      </Badge>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDelete(partnership.id)}
                    >
                      <Trash className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {partnership.description || 'No description'}
                  </p>
                  {partnership.dealValue && (
                    <p className="text-sm font-semibold text-accent">
                      ${partnership.dealValue.toLocaleString()}
                    </p>
                  )}
                  <Select
                    value={partnership.status}
                    onValueChange={(value: any) => handleUpdateStatus(partnership.id, value)}
                  >
                    <SelectTrigger className="w-full text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="opportunity">Opportunity</SelectItem>
                      <SelectItem value="applied">Applied</SelectItem>
                      <SelectItem value="negotiating">Negotiating</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>
            ))}
          </div>

          {safePartnerships.length === 0 && (
            <Card className="p-12 text-center">
              <CardDescription>
                No brand partnerships yet. Add opportunities to start tracking!
              </CardDescription>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card className="p-8 text-center border-dashed">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
                <TrendUp className="w-8 h-8 text-accent" weight="fill" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Market Trends</h3>
                <CardDescription className="max-w-md">
                  Track trending content and market insights to identify brand partnership opportunities.
                </CardDescription>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={isCreating} onOpenChange={setIsCreating}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Brand Partnership</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Brand Name</label>
              <Input
                placeholder="Brand name..."
                value={newPartnership.brandName}
                onChange={(e) => setNewPartnership({ ...newPartnership, brandName: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Description</label>
              <Textarea
                placeholder="Partnership details..."
                value={newPartnership.description}
                onChange={(e) => setNewPartnership({ ...newPartnership, description: e.target.value })}
                rows={3}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Deal Value ($)</label>
              <Input
                type="number"
                placeholder="10000"
                value={newPartnership.dealValue}
                onChange={(e) => setNewPartnership({ ...newPartnership, dealValue: e.target.value })}
              />
            </div>
            <div className="flex gap-2 pt-2">
              <Button onClick={handleCreate} className="flex-1 accent-glow-hover">Add Partnership</Button>
              <Button onClick={() => setIsCreating(false)} variant="outline">Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
