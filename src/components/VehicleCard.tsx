import { Vehicle } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Users, Gear, GasPump, Suitcase, Star, Lightning } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface VehicleCardProps {
  vehicle: Vehicle
  onSelect: (vehicle: Vehicle) => void
  index: number
}

export function VehicleCard({ vehicle, onSelect, index }: VehicleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-300 border-2 hover:border-accent/50 relative">
        {vehicle.premium && (
          <div className="absolute top-4 right-4 z-10">
            <Badge className="bg-gradient-to-r from-accent to-primary text-white">
              Premium
            </Badge>
          </div>
        )}
        
        <div className="aspect-[16/10] overflow-hidden bg-muted relative">
          <img
            src={vehicle.image}
            alt={vehicle.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
  )
}
