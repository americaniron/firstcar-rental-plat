import { useState, useRef, useEffect } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { X, ArrowsOutCardinal, ArrowClockwise, Info } from '@phosphor-icons/react'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import { get360Data } from '@/data/vehicle360Data'

interface Vehicle360ViewerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  vehicleName: string
  vehicleId: string
  vehicleCategory: string
  frameCount?: number
}

export function Vehicle360Viewer({
  open,
  onOpenChange,
  vehicleName,
  vehicleId,
  vehicleCategory,
  frameCount = 36
}: Vehicle360ViewerProps) {
  const [currentFrame, setCurrentFrame] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [isAutoRotating, setIsAutoRotating] = useState(true)
  const [showInstructions, setShowInstructions] = useState(true)
  const [imagesLoaded, setImagesLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragStartX = useRef(0)
  const lastFrame = useRef(0)
  const rotationX = useMotionValue(0)
  
  const { t } = useLanguage()
  const vehicle360Data = get360Data(vehicleId)

  useEffect(() => {
    if (open && vehicle360Data.frames.length > 0) {
      const preloadImages = async () => {
        const imagePromises = vehicle360Data.frames.map((src) => {
          return new Promise((resolve, reject) => {
            const img = new Image()
            img.src = src
            img.onload = resolve
            img.onerror = reject
          })
        })
        
        try {
          await Promise.all(imagePromises)
          setImagesLoaded(true)
        } catch (error) {
          console.error('Error preloading 360 images:', error)
          setImagesLoaded(true)
        }
      }
      
      preloadImages()
    }
  }, [open, vehicle360Data.frames])

  useEffect(() => {
    if (!open) {
      setCurrentFrame(0)
      setIsAutoRotating(true)
      setShowInstructions(true)
      setImagesLoaded(false)
      return
    }

    if (isAutoRotating && !isDragging && imagesLoaded) {
      const interval = setInterval(() => {
        setCurrentFrame(prev => (prev + 1) % vehicle360Data.frameCount)
      }, 150)
      return () => clearInterval(interval)
    }
  }, [open, isAutoRotating, isDragging, imagesLoaded, vehicle360Data.frameCount])

  useEffect(() => {
    if (showInstructions && open) {
      const timer = setTimeout(() => setShowInstructions(false), 4000)
      return () => clearTimeout(timer)
    }
  }, [showInstructions, open])

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true)
    setIsAutoRotating(false)
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    dragStartX.current = clientX
    lastFrame.current = currentFrame
    setShowInstructions(false)
  }

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const deltaX = clientX - dragStartX.current
    const sensitivity = 0.5
    const frameDelta = Math.floor(deltaX * sensitivity)
    
    const newFrame = (lastFrame.current - frameDelta + vehicle360Data.frameCount * 10) % vehicle360Data.frameCount
    setCurrentFrame(newFrame)
    rotationX.set(deltaX)
  }

  const handleDragEnd = () => {
    setIsDragging(false)
    animate(rotationX, 0, { duration: 0.3 })
  }

  const handleAutoRotate = () => {
    setIsAutoRotating(!isAutoRotating)
  }

  const handleReset = () => {
    setCurrentFrame(0)
    setIsAutoRotating(true)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl w-full h-[90vh] p-0 overflow-hidden bg-background">
        <div className="relative w-full h-full flex flex-col">
          <DialogHeader className="px-6 pt-6 pb-4 border-b bg-card/50 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="font-['Outfit'] text-2xl md:text-3xl">
                  360° Interior View
                </DialogTitle>
                <DialogDescription className="text-base mt-1">
                  {vehicleName}
                </DialogDescription>
              </div>
              <Badge variant="secondary" className="text-sm px-3 py-1">
                Frame {currentFrame + 1} / {vehicle360Data.frameCount}
              </Badge>
            </div>
          </DialogHeader>

          <div className="flex-1 relative bg-gradient-to-br from-background via-muted/20 to-background">
            <div
              ref={containerRef}
              className="w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none relative overflow-hidden"
              onMouseDown={handleDragStart}
              onMouseMove={handleDragMove}
              onMouseUp={handleDragEnd}
              onMouseLeave={handleDragEnd}
              onTouchStart={handleDragStart}
              onTouchMove={handleDragMove}
              onTouchEnd={handleDragEnd}
            >
              <motion.div
                className="relative w-full h-full max-w-5xl max-h-[600px]"
                animate={{
                  scale: isDragging ? 1.02 : 1,
                }}
                transition={{ duration: 0.2 }}
              >
                {!imagesLoaded && (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                      <p className="text-muted-foreground">Loading 360° View...</p>
                    </div>
                  </div>
                )}
                <img
                  src={vehicle360Data.frames[currentFrame]}
                  alt={`${vehicleName} interior - frame ${currentFrame}`}
                  className={`w-full h-full object-contain select-none pointer-events-none transition-opacity duration-200 ${
                    imagesLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  draggable={false}
                  loading="eager"
                />

                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: showInstructions ? 1 : 0, y: showInstructions ? 0 : -20 }}
                      className="bg-black/80 backdrop-blur-md text-white px-4 py-3 rounded-lg flex items-center gap-3 max-w-md"
                    >
                      <ArrowsOutCardinal size={24} weight="bold" className="text-accent flex-shrink-0" />
                      <div className="text-sm">
                        <p className="font-semibold mb-0.5">Drag to Rotate</p>
                        <p className="text-white/70">Click and drag to explore the interior from all angles</p>
                      </div>
                    </motion.div>
                  </div>

                  <div className="absolute inset-0 rounded-xl ring-1 ring-white/10 pointer-events-none" />
                </div>
              </motion.div>

              {isDragging && (
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium">
                  Rotating... {Math.round((currentFrame / vehicle360Data.frameCount) * 360)}°
                </div>
              )}
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-card/90 backdrop-blur-xl border shadow-xl rounded-full px-4 py-3">
              <Button
                variant={isAutoRotating ? "default" : "outline"}
                size="sm"
                onClick={handleAutoRotate}
                className="rounded-full gap-2"
              >
                <ArrowClockwise size={18} weight="bold" className={isAutoRotating ? 'animate-spin' : ''} />
                {isAutoRotating ? 'Auto' : 'Manual'}
              </Button>
              
              <div className="h-6 w-px bg-border" />
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleReset}
                className="rounded-full gap-2"
              >
                Reset
              </Button>

              <div className="h-6 w-px bg-border" />

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowInstructions(true)}
                className="rounded-full"
              >
                <Info size={18} weight="bold" />
              </Button>
            </div>
          </div>

          <div className="px-6 py-4 border-t bg-card/50 backdrop-blur-sm">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Interior Features</p>
                <div className="flex gap-2 flex-wrap">
                  {vehicle360Data.interiorFeatures.map((feature, index) => (
                    <Badge key={index} variant="outline">{feature}</Badge>
                  ))}
                </div>
              </div>
              
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                onClick={() => onOpenChange(false)}
              >
                Book This Vehicle
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
