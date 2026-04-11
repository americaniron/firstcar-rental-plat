import { Button } from '@/components/ui/button'
import { ArrowRight, Lightning, Shield, Users } from '@phosphor-icons/react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { BookingWidget } from './BookingWidget'
import { BookingFormData } from '@/types'
import { useState, useRef, useEffect } from 'react'

interface HeroSectionProps {
  onSearch: (data: BookingFormData) => void
}

export function HeroSection({ onSearch }: HeroSectionProps) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  })

  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.7, 0.95])
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  useEffect(() => {
    const playVideo = async () => {
      if (videoRef.current) {
        try {
          videoRef.current.muted = true
          videoRef.current.defaultMuted = true
          videoRef.current.volume = 0
          videoRef.current.playsInline = true
          videoRef.current.setAttribute('playsinline', '')
          videoRef.current.setAttribute('webkit-playsinline', '')
          
          const playPromise = videoRef.current.play()
          if (playPromise !== undefined) {
            playPromise
              .then(() => {
                setIsVideoLoaded(true)
              })
              .catch((error) => {
                console.log('Video autoplay prevented:', error)
                setIsVideoLoaded(true)
              })
          }
        } catch (error) {
          console.log('Video error:', error)
          setIsVideoLoaded(true)
        }
      }
    }
    
    const timer = setTimeout(playVideo, 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y: videoY }}
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          webkit-playsinline="true"
          x-webkit-airplay="allow"
          onLoadedData={() => {
            setIsVideoLoaded(true)
            if (videoRef.current) {
              videoRef.current.play().catch(() => {})
            }
          }}
          onCanPlay={() => {
            if (videoRef.current) {
              videoRef.current.play().catch(() => {})
            }
          }}
          onLoadedMetadata={() => {
            if (videoRef.current) {
              videoRef.current.play().catch(() => {})
            }
          }}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ pointerEvents: 'none' }}
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-driving-through-city-streets-at-night-9739/1080p.mp4"
            type="video/mp4"
          />
          <source
            src="https://player.vimeo.com/external/371433846.hd.mp4?s=c6c1b8e3e8e7e0e3e3e3e3e3e3e3e3e3e3e3e3e3&profile_id=175"
            type="video/mp4"
          />
        </video>
        
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/70 to-secondary/80"
          style={{ opacity: overlayOpacity }}
        />
        
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,107,0,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,107,0,0.15),transparent_50%)]" />
      </motion.div>

      <AnimatePresence>
        {!isVideoLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-secondary/85" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "20%"]) }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 2 }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 2 }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: '2s' }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: '4s' }}
        />
      </motion.div>

      <motion.div 
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className="text-center mb-12">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6"
          >
            <Lightning size={20} weight="fill" className="text-accent" />
            <span className="text-sm font-medium text-white">Premium Luxury Fleet</span>
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="font-['Outfit'] text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Experience Luxury
            <br />
            <span className="bg-gradient-to-r from-accent via-white to-accent bg-clip-text text-transparent animate-gradient">
              On Every Journey
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/90 max-w-2xl mx-auto mb-8"
          >
            Premium vehicles, effortless booking, and unmatched service.
            Your perfect drive awaits.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-6 mb-16"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <Shield size={24} weight="bold" className="text-accent" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="text-sm text-white/80">Insured</div>
              </div>
            </div>

            <div className="w-px h-12 bg-white/20" />

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <Users size={24} weight="bold" className="text-accent" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-white">50K+</div>
                <div className="text-sm text-white/80">Happy Clients</div>
              </div>
            </div>

            <div className="w-px h-12 bg-white/20" />

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <Lightning size={24} weight="bold" className="text-accent" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-white">24/7</div>
                <div className="text-sm text-white/80">Support</div>
              </div>
            </div>
          </motion.div>
        </div>

        <BookingWidget onSearch={onSearch} />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:text-accent hover:bg-white/10"
            onClick={() => {
              document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            View Our Fleet
            <ArrowRight size={16} weight="bold" className="ml-2" />
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}
