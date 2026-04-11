import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendUp, TrendDown } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface StatsCardProps {
  title: string
  value: string | number
  change: number
  icon: React.ReactNode
  index: number
}

export function StatsCard({ title, value, change, icon, index }: StatsCardProps) {
  const isPositive = change >= 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="relative overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <div className="text-accent">{icon}</div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold font-['Outfit']">{value}</div>
          <div className="flex items-center gap-1 mt-2">
            {isPositive ? (
              <TrendUp size={16} weight="bold" className="text-green-600" />
            ) : (
              <TrendDown size={16} weight="bold" className="text-red-600" />
            )}
            <span
              className={`text-sm font-medium ${
                isPositive ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {isPositive ? '+' : ''}{change}%
            </span>
            <span className="text-sm text-muted-foreground ml-1">vs last month</span>
          </div>
        </CardContent>
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -mr-16 -mt-16" />
      </Card>
    </motion.div>
  )
}
