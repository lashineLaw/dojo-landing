import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import {
  IdentificationCard,
  Camera,
  Upload,
  Video,
  Microphone,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Sparkle
} from '@phosphor-icons/react'
import { Clone, TrainingVideo, VoiceSample } from '@/lib/types'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface CloneTrainingWizardProps {
  onComplete: (clone: Clone) => void
  onCancel: () => void
}

const WIZARD_STEPS = [
  { id: 'identity', title: 'Identity Verification', icon: IdentificationCard },
  { id: 'videos', title: 'Video Training Data', icon: Video },
  { id: 'voice', title: 'Voice Samples', icon: Microphone },
  { id: 'review', title: 'Review & Submit', icon: CheckCircle }
]

export function CloneTrainingWizard({ onComplete, onCancel }: CloneTrainingWizardProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [cloneName, setCloneName] = useState('')
  const [cloneDescription, setCloneDescription] = useState('')
  
  const [idUploaded, setIdUploaded] = useState(false)
  const [livenessComplete, setLivenessComplete] = useState(false)
  const [consentSigned, setConsentSigned] = useState(false)
  const [ageVerified, setAgeVerified] = useState(false)
  
  const [trainingVideos, setTrainingVideos] = useState<TrainingVideo[]>([])
  const [voiceSamples, setVoiceSamples] = useState<VoiceSample[]>([])
  
  const [isSubmitting, setIsSubmitting] = useState(false)

  const currentStepData = WIZARD_STEPS[currentStep]
  const isFirstStep = currentStep === 0
  const isLastStep = currentStep === WIZARD_STEPS.length - 1

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return idUploaded && livenessComplete && consentSigned && ageVerified
      case 1:
        return trainingVideos.length >= 5 && 
               trainingVideos.reduce((sum, v) => sum + v.duration, 0) >= 600
      case 2:
        return voiceSamples.length >= 3 && 
               voiceSamples.reduce((sum, v) => sum + v.duration, 0) >= 600
      case 3:
        return cloneName.trim().length > 0
      default:
        return false
    }
  }

  const handleNext = () => {
    if (currentStep < WIZARD_STEPS.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSimulateUpload = (type: 'video' | 'voice' | 'id' | 'liveness') => {
    if (type === 'id') {
      setTimeout(() => {
        setIdUploaded(true)
        toast.success('ID document verified')
      }, 1000)
    } else if (type === 'liveness') {
      setTimeout(() => {
        setLivenessComplete(true)
        toast.success('Liveness check passed')
      }, 2000)
    } else if (type === 'video') {
      const newVideo: TrainingVideo = {
        id: `vid-${Date.now()}`,
        fileName: `training-video-${trainingVideos.length + 1}.mp4`,
        duration: 120 + Math.random() * 180,
        size: 50000000 + Math.random() * 100000000,
        uploadedAt: Date.now(),
        status: 'ready'
      }
      setTrainingVideos([...trainingVideos, newVideo])
      toast.success('Video uploaded successfully')
    } else if (type === 'voice') {
      const newSample: VoiceSample = {
        id: `voice-${Date.now()}`,
        fileName: `voice-sample-${voiceSamples.length + 1}.mp3`,
        duration: 180 + Math.random() * 300,
        size: 5000000 + Math.random() * 10000000,
        uploadedAt: Date.now(),
        status: 'ready'
      }
      setVoiceSamples([...voiceSamples, newSample])
      toast.success('Voice sample uploaded successfully')
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    
    setTimeout(() => {
      const newClone: Clone = {
        id: `clone-${Date.now()}`,
        name: cloneName,
        description: cloneDescription || undefined,
        status: 'training',
        trainingData: {
          videos: trainingVideos,
          voiceSamples: voiceSamples,
          totalVideoDuration: trainingVideos.reduce((sum, v) => sum + v.duration, 0),
          totalVoiceDuration: voiceSamples.reduce((sum, v) => sum + v.duration, 0)
        },
        verification: {
          livenessCheck: livenessComplete,
          consentSigned: consentSigned,
          ageVerified: ageVerified,
          verifiedAt: Date.now(),
          status: 'verified'
        },
        trainingProgress: {
          visualModel: 0,
          voiceModel: 0,
          qualityValidation: 0,
          overall: 0
        },
        trainingStartedAt: Date.now(),
        version: 1,
        isLicensable: false,
        analytics: {
          totalVideosGenerated: 0,
          totalDuration: 0,
          platformBreakdown: {},
          licensingRevenue: 0,
          activeContracts: 0
        },
        createdAt: Date.now(),
        updatedAt: Date.now()
      }

      onComplete(newClone)
      toast.success('Clone training started! Check the Manage tab for progress.')
      setIsSubmitting(false)
    }, 2000)
  }

  const totalVideoDuration = trainingVideos.reduce((sum, v) => sum + v.duration, 0)
  const totalVoiceDuration = voiceSamples.reduce((sum, v) => sum + v.duration, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Train Your AI Clone</h2>
          <p className="text-muted-foreground text-sm">
            Follow the steps to create your digital avatar
          </p>
        </div>
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>

      <div className="flex items-center justify-between gap-2">
        {WIZARD_STEPS.map((step, index) => {
          const Icon = step.icon
          const isActive = index === currentStep
          const isComplete = index < currentStep
          
          return (
            <div key={step.id} className="flex-1">
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                    isActive && "bg-accent text-accent-foreground",
                    isComplete && "bg-green-500/20 text-green-500",
                    !isActive && !isComplete && "bg-muted text-muted-foreground"
                  )}
                >
                  {isComplete ? (
                    <CheckCircle className="w-5 h-5" weight="fill" />
                  ) : (
                    <Icon className="w-5 h-5" weight={isActive ? 'fill' : 'regular'} />
                  )}
                </div>
                <div className="hidden md:block flex-1">
                  <p className={cn(
                    "text-sm font-medium",
                    isActive && "text-foreground",
                    !isActive && "text-muted-foreground"
                  )}>
                    {step.title}
                  </p>
                </div>
                {index < WIZARD_STEPS.length - 1 && (
                  <div className={cn(
                    "hidden md:block h-px flex-1 transition-all",
                    isComplete ? "bg-green-500" : "bg-border"
                  )} />
                )}
              </div>
            </div>
          )
        })}
      </div>

      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center gap-3">
            <currentStepData.icon className="w-6 h-6 text-accent" weight="fill" />
            <div>
              <CardTitle>{currentStepData.title}</CardTitle>
              <CardDescription>Step {currentStep + 1} of {WIZARD_STEPS.length}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {currentStep === 0 && (
            <div className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                <p className="font-medium text-sm">Identity verification ensures:</p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    Only you can create a clone of yourself
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    Age verification (18+ required)
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    Prevent unauthorized use of your likeness
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Label className="font-medium">Government ID Upload</Label>
                    {idUploaded && <CheckCircle className="w-5 h-5 text-green-500" weight="fill" />}
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">
                    Upload a photo of your driver's license, passport, or national ID
                  </p>
                  <Button
                    onClick={() => handleSimulateUpload('id')}
                    variant={idUploaded ? 'secondary' : 'default'}
                    disabled={idUploaded}
                    className="w-full"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {idUploaded ? 'ID Verified' : 'Upload ID Document'}
                  </Button>
                </div>

                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Label className="font-medium">Liveness Check</Label>
                    {livenessComplete && <CheckCircle className="w-5 h-5 text-green-500" weight="fill" />}
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">
                    Take a real-time selfie to confirm you're a real person
                  </p>
                  <Button
                    onClick={() => handleSimulateUpload('liveness')}
                    variant={livenessComplete ? 'secondary' : 'default'}
                    disabled={livenessComplete || !idUploaded}
                    className="w-full"
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    {livenessComplete ? 'Liveness Verified' : 'Start Liveness Check'}
                  </Button>
                </div>

                <div className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="age-verify"
                      checked={ageVerified}
                      onCheckedChange={(checked) => setAgeVerified(checked as boolean)}
                    />
                    <Label htmlFor="age-verify" className="text-sm cursor-pointer">
                      I confirm that I am 18 years or older
                    </Label>
                  </div>
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="consent"
                      checked={consentSigned}
                      onCheckedChange={(checked) => setConsentSigned(checked as boolean)}
                    />
                    <Label htmlFor="consent" className="text-sm cursor-pointer">
                      I consent to the creation of my AI clone and understand the terms of use
                    </Label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <p className="font-medium text-sm">Video Requirements:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Minimum 5 videos, 2+ minutes each (10+ minutes total)</li>
                  <li>• Good lighting with clear view of your face</li>
                  <li>• Various angles and expressions recommended</li>
                  <li>• Speak naturally and clearly in each video</li>
                </ul>
              </div>

              <div className="border-2 border-dashed rounded-lg p-8 text-center">
                <Video className="w-12 h-12 text-accent mx-auto mb-3" weight="fill" />
                <p className="font-medium mb-2">Upload Training Videos</p>
                <p className="text-sm text-muted-foreground mb-4">
                  {trainingVideos.length} video{trainingVideos.length !== 1 ? 's' : ''} uploaded • 
                  {Math.floor(totalVideoDuration / 60)} min {Math.floor(totalVideoDuration % 60)} sec
                </p>
                <Button onClick={() => handleSimulateUpload('video')}>
                  <Upload className="w-4 h-4 mr-2" />
                  Add Video
                </Button>
              </div>

              {trainingVideos.length > 0 && (
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Uploaded Videos</Label>
                  <div className="space-y-2">
                    {trainingVideos.map((video) => (
                      <div key={video.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Video className="w-5 h-5 text-accent" weight="fill" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{video.fileName}</p>
                          <p className="text-xs text-muted-foreground">
                            {Math.floor(video.duration / 60)}:{(video.duration % 60).toFixed(0).padStart(2, '0')} •{' '}
                            {(video.size / 1000000).toFixed(1)} MB
                          </p>
                        </div>
                        <Badge variant="secondary">Ready</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {totalVideoDuration >= 600 && (
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" weight="fill" />
                  <p className="text-sm text-green-600 dark:text-green-400">
                    Minimum video duration requirement met!
                  </p>
                </div>
              )}
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <p className="font-medium text-sm">Voice Requirements:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Minimum 10 minutes of clear speech</li>
                  <li>• Record in a quiet environment</li>
                  <li>• Vary your tone and emotion across samples</li>
                  <li>• Read scripts, have conversations, or improvise</li>
                </ul>
              </div>

              <div className="border-2 border-dashed rounded-lg p-8 text-center">
                <Microphone className="w-12 h-12 text-accent mx-auto mb-3" weight="fill" />
                <p className="font-medium mb-2">Upload Voice Samples</p>
                <p className="text-sm text-muted-foreground mb-4">
                  {voiceSamples.length} sample{voiceSamples.length !== 1 ? 's' : ''} uploaded • 
                  {Math.floor(totalVoiceDuration / 60)} min {Math.floor(totalVoiceDuration % 60)} sec
                </p>
                <Button onClick={() => handleSimulateUpload('voice')}>
                  <Upload className="w-4 h-4 mr-2" />
                  Add Voice Sample
                </Button>
              </div>

              {voiceSamples.length > 0 && (
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Uploaded Samples</Label>
                  <div className="space-y-2">
                    {voiceSamples.map((sample) => (
                      <div key={sample.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Microphone className="w-5 h-5 text-accent" weight="fill" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{sample.fileName}</p>
                          <p className="text-xs text-muted-foreground">
                            {Math.floor(sample.duration / 60)}:{(sample.duration % 60).toFixed(0).padStart(2, '0')} •{' '}
                            {(sample.size / 1000000).toFixed(1)} MB
                          </p>
                        </div>
                        <Badge variant="secondary">Ready</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {totalVoiceDuration >= 600 && (
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" weight="fill" />
                  <p className="text-sm text-green-600 dark:text-green-400">
                    Minimum voice duration requirement met!
                  </p>
                </div>
              )}
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="clone-name">Clone Name</Label>
                <Input
                  id="clone-name"
                  placeholder="e.g., My Professional Clone, Casual Me, etc."
                  value={cloneName}
                  onChange={(e) => setCloneName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="clone-description">Description (Optional)</Label>
                <Textarea
                  id="clone-description"
                  placeholder="Add notes about this clone version..."
                  value={cloneDescription}
                  onChange={(e) => setCloneDescription(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                <p className="font-medium text-sm">Training Summary:</p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Videos</p>
                    <p className="font-semibold">{trainingVideos.length} files</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Video Duration</p>
                    <p className="font-semibold">{Math.floor(totalVideoDuration / 60)} minutes</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Voice Samples</p>
                    <p className="font-semibold">{voiceSamples.length} files</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Voice Duration</p>
                    <p className="font-semibold">{Math.floor(totalVoiceDuration / 60)} minutes</p>
                  </div>
                </div>
              </div>

              <div className="bg-accent/5 border border-accent/30 rounded-lg p-4 space-y-2">
                <div className="flex items-start gap-2">
                  <Sparkle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" weight="fill" />
                  <div className="space-y-1">
                    <p className="font-medium text-sm">What happens next:</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Visual model training: ~2-4 hours</li>
                      <li>• Voice model training: ~1-2 hours</li>
                      <li>• Quality validation: ~30 minutes</li>
                      <li>• You'll receive a demo video for review</li>
                      <li>• Once approved, your clone will be active!</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={isFirstStep}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        {isLastStep ? (
          <Button
            onClick={handleSubmit}
            disabled={!canProceed() || isSubmitting}
            className="min-w-[160px]"
          >
            {isSubmitting ? (
              <>
                <Sparkle className="w-4 h-4 mr-2 animate-spin" />
                Starting Training...
              </>
            ) : (
              <>
                <Sparkle className="w-4 h-4 mr-2" weight="fill" />
                Start Training
              </>
            )}
          </Button>
        ) : (
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
          >
            Continue
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  )
}
