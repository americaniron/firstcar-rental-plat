import { useState } from 'react'
import { Vehicle } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Users, Gear, GasPump, Suitcase, Star, Lightning, CubeTransparent } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { Vehicle360Viewer } from './Vehicle360Viewer'

interface VehicleCardProps {
  vehicle: Vehicle
  onSelect: (vehicle: Vehicle) => void
  index: number
}

export function VehicleCard({ vehicle, onSelect, index }: VehicleCardProps) {
  const [show360, setShow360] = useState(false)

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        whileHover={{ y: -8 }}
      >
          <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-500 border-2 hover:border-accent/50 relative bg-card/50 backdrop-blur-sm">
            <div className="absolute top-4 left-4 right-4 z-10 flex items-start justify-between">
              {vehicle.premium && (
                <motion.div
                  initial={{ x: -100 }}
                  animate={{ x: 0 }}
                  transition={{ delay: index * 0.05 + 0.2 }}
                >
                  <Badge className="bg-gradient-to-r from-accent via-accent/80 to-primary text-white shadow-lg animate-pulse-glow">
                    <Lightning size={14} weight="fill" className="mr-1" />
                    Premium
                  </Badge>
                </motion.div>
              )}
              {!vehicle.premium && <div />}
              
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <motion.div
                      initial={{ x: 100, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.05 + 0.3 }}
                    >
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={(e) => {
                          e.stopPropagation()
                          setShow360(true)
                        }}
                        className="rounded-full gap-1.5 bg-black/70 backdrop-blur-md hover:bg-black/90 text-white border-white/20 shadow-xl hover:scale-105 transition-all"
                      >
                        <motion.div
                          animate={{ rotateY: [0, 360] }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        >
                          <CubeTransparent size={18} weight="bold" />
                        </motion.div>
                        <span className="font-semibold">360° View</span>
                      </Button>
                    </motion.div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Explore the interior - drag to rotate!</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            
            <div className="aspect-[16/10] overflow-hidden bg-muted relative">
              <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                src={vehicle.image}
                alt={vehicle.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileHover={{ opacity: 1, y: 0 }}
                className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
              >
                <div className="flex items-center gap-2">
                  <div className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-primary">
                    Available Now
                  </div>
                </div>
              </motion.div>
            </div>

          <div className="p-6 space-y-4">
            <div>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-['Outfit'] text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                    {vehicle.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{vehicle.brand}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Star size={16} weight="fill" className="text-amber-500" />
                  <span className="text-sm font-semibold">{vehicle.rating}</span>
                  <span className="text-xs text-muted-foreground">({vehicle.reviews})</span>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="secondary" className="text-xs">
                  {vehicle.category}
                </Badge>
                {vehicle.specs.fuel === 'electric' && (
                  <Badge variant="secondary" className="text-xs flex items-center gap-1">
                    <Lightning size={12} weight="fill" />
                    Electric
                  </Badge>
                )}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3 py-3 border-y">
              <div className="flex flex-col items-center gap-1">
                <Users size={18} weight="bold" className="text-muted-foreground" />
                <span className="text-xs font-medium">{vehicle.specs.seats}</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Gear size={18} weight="bold" className="text-muted-foreground" />
                <span className="text-xs font-medium capitalize">{vehicle.specs.transmission}</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <GasPump size={18} weight="bold" className="text-muted-foreground" />
                <span className="text-xs font-medium capitalize">{vehicle.specs.fuel}</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Suitcase size={18} weight="bold" className="text-muted-foreground" />
                <span className="text-xs font-medium">{vehicle.specs.luggage}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="font-['Outfit'] text-3xl font-bold text-primary">
                    ${vehicle.price}
                  </span>
                  <span className="text-sm text-muted-foreground">/day</span>
                </div>
              </div>

              <Button
                onClick={() => onSelect(vehicle)}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Book Now
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      <Vehicle360Viewer
        open={show360}
        onOpenChange={setShow360}
        vehicleName={vehicle.name}
        vehicleId={vehicle.id}
        vehicleCategory={vehicle.category}
      />
    </>
  )
}
