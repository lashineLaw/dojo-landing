import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Handshake,
  ChartLine,
  CheckCircle,
  Play,
  Pause,
  X
} from '@phosphor-icons/react'
import { Clone, CloneLicenseContract } from '@/lib/types'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface CloneLicensingProps {
  clones: Clone[]
}

export function CloneLicensing({ clones }: CloneLicensingProps) {
  const [contracts, setContracts] = useKV<CloneLicenseContract[]>('clone-license-contracts', [])
  const [showNewContract, setShowNewContract] = useState(false)
  const [selectedCloneId, setSelectedCloneId] = useState('')
  const [brandName, setBrandName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [usageType, setUsageType] = useState<'per-use' | 'monthly' | 'custom'>('monthly')
  const [totalValue, setTotalValue] = useState('')

  const safeContracts = contracts || []

  const handleCreateContract = () => {
    if (!selectedCloneId || !brandName || !contactEmail || !totalValue) {
      toast.error('Please fill in all fields')
      return
    }

    const newContract: CloneLicenseContract = {
      id: `contract-${Date.now()}`,
      cloneId: selectedCloneId,
      brandName,
      contactEmail,
      usageType,
      startDate: Date.now(),
      totalValue: parseFloat(totalValue),
      videosGenerated: 0,
      status: 'pending',
      termsAccepted: false,
      createdAt: Date.now()
    }

    setContracts((current) => [...(current || []), newContract])
    toast.success('License contract created!')
    setShowNewContract(false)
    setBrandName('')
    setContactEmail('')
    setTotalValue('')
  }

  const handleActivateContract = (contractId: string) => {
    setContracts((current) =>
      (current || []).map(contract =>
        contract.id === contractId
          ? { ...contract, status: 'active' as const, termsAccepted: true }
          : contract
      )
    )
    toast.success('Contract activated')
  }

  const handleCancelContract = (contractId: string) => {
    setContracts((current) =>
      (current || []).map(contract =>
        contract.id === contractId
          ? { ...contract, status: 'cancelled' as const, endDate: Date.now() }
          : contract
      )
    )
    toast.success('Contract cancelled')
  }

  if (clones.length === 0) {
    return (
      <Card className="p-8 text-center border-dashed">
        <Handshake className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
        <p className="text-sm text-muted-foreground">
          You need an active clone to create licensing contracts
        </p>
      </Card>
    )
  }

  const totalRevenue = safeContracts.reduce((sum, c) => 
    c.status === 'active' ? sum + c.totalValue : sum, 0
  )
  const activeContracts = safeContracts.filter(c => c.status === 'active').length

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Contracts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{activeContracts}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">${totalRevenue.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Contracts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{safeContracts.length}</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="contracts" className="w-full">
        <TabsList>
          <TabsTrigger value="contracts">
            <Handshake className="w-4 h-4 mr-2" />
            Contracts
          </TabsTrigger>
          <TabsTrigger value="analytics">
            <ChartLine className="w-4 h-4 mr-2" />
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="contracts" className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">License Contracts</h3>
              <p className="text-sm text-muted-foreground">Manage brand partnerships for your clones</p>
            </div>
            <Button onClick={() => setShowNewContract(true)}>
              <Handshake className="w-4 h-4 mr-2" />
              New Contract
            </Button>
          </div>

          {showNewContract && (
            <Card className="border-2 border-accent/30">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Create New License Contract</CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setShowNewContract(false)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Select Clone</Label>
                  <select
                    value={selectedCloneId}
                    onChange={(e) => setSelectedCloneId(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md bg-background"
                  >
                    <option value="">Choose a clone...</option>
                    {clones.map((clone) => (
                      <option key={clone.id} value={clone.id}>
                        {clone.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Brand Name</Label>
                  <Input
                    placeholder="E.g., Acme Corp"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Contact Email</Label>
                  <Input
                    type="email"
                    placeholder="contact@brand.com"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Usage Type</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['per-use', 'monthly', 'custom'] as const).map((type) => (
                      <button
                        key={type}
                        onClick={() => setUsageType(type)}
                        className={cn(
                          'p-2 border rounded-md text-sm transition-all capitalize',
                          usageType === type
                            ? 'border-accent bg-accent/10'
                            : 'border-border hover:border-accent/50'
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Contract Value ($)</Label>
                  <Input
                    type="number"
                    placeholder="10000"
                    value={totalValue}
                    onChange={(e) => setTotalValue(e.target.value)}
                  />
                </div>

                <Button onClick={handleCreateContract} className="w-full">
                  <CheckCircle className="w-4 h-4 mr-2" weight="fill" />
                  Create Contract
                </Button>
              </CardContent>
            </Card>
          )}

          {safeContracts.length === 0 ? (
            <Card className="p-8 text-center border-dashed">
              <Handshake className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">No license contracts yet</p>
            </Card>
          ) : (
            <div className="space-y-3">
              {safeContracts.map((contract) => {
                const clone = clones.find(c => c.id === contract.cloneId)
                
                return (
                  <Card key={contract.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <CardTitle className="text-base">{contract.brandName}</CardTitle>
                            <Badge 
                              variant={
                                contract.status === 'active' ? 'default' : 
                                contract.status === 'pending' ? 'secondary' : 
                                'outline'
                              }
                              className="capitalize"
                            >
                              {contract.status}
                            </Badge>
                          </div>
                          <CardDescription>
                            {clone?.name} • {contract.contactEmail}
                          </CardDescription>
                        </div>

                        <div className="flex gap-2">
                          {contract.status === 'pending' && (
                            <Button size="sm" onClick={() => handleActivateContract(contract.id)}>
                              <Play className="w-4 h-4 mr-2" weight="fill" />
                              Activate
                            </Button>
                          )}
                          {contract.status === 'active' && (
                            <Button size="sm" variant="outline" onClick={() => handleCancelContract(contract.id)}>
                              <Pause className="w-4 h-4 mr-2" />
                              Cancel
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Contract Value</p>
                          <p className="text-lg font-bold">${contract.totalValue.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Usage Type</p>
                          <p className="text-lg font-bold capitalize">{contract.usageType}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Videos Generated</p>
                          <p className="text-lg font-bold">{contract.videosGenerated}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Start Date</p>
                          <p className="text-sm font-medium">
                            {new Date(contract.startDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="analytics" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Licensing Analytics</CardTitle>
              <CardDescription>Performance metrics for your licensed clones</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {clones.map((clone) => {
                  const cloneContracts = safeContracts.filter(c => c.cloneId === clone.id)
                  const cloneRevenue = cloneContracts.reduce((sum, c) => 
                    c.status === 'active' ? sum + c.totalValue : sum, 0
                  )

                  return (
                    <div key={clone.id} className="border rounded-lg p-4">
                      <p className="font-semibold mb-3">{clone.name}</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Contracts</span>
                          <span className="font-medium">{cloneContracts.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Revenue</span>
                          <span className="font-medium">${cloneRevenue.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Active</span>
                          <span className="font-medium">
                            {cloneContracts.filter(c => c.status === 'active').length}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
