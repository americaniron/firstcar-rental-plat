import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { RevenueDataPoint } from '@/types/admin'

interface RevenueChartProps {
  data: RevenueDataPoint[]
}

export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-['Outfit']">Revenue & Bookings Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.88 0.01 260)" />
            <XAxis 
              dataKey="date" 
              stroke="oklch(0.50 0.02 260)"
              tick={{ fill: 'oklch(0.50 0.02 260)' }}
              tickFormatter={(value) => {
                const date = new Date(value)
                return `${date.getMonth() + 1}/${date.getDate()}`
              }}
            />
            <YAxis 
              yAxisId="left"
              stroke="oklch(0.72 0.18 195)"
              tick={{ fill: 'oklch(0.50 0.02 260)' }}
            />
            <YAxis 
              yAxisId="right" 
              orientation="right"
              stroke="oklch(0.25 0.08 250)"
              tick={{ fill: 'oklch(0.50 0.02 260)' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'oklch(0.99 0.003 270)',
                border: '1px solid oklch(0.88 0.01 260)',
                borderRadius: '0.75rem'
              }}
            />
            <Legend />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="revenue" 
              stroke="oklch(0.72 0.18 195)" 
              strokeWidth={3}
              dot={{ fill: 'oklch(0.72 0.18 195)', r: 4 }}
              name="Revenue ($)"
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="bookings" 
              stroke="oklch(0.25 0.08 250)" 
              strokeWidth={3}
              dot={{ fill: 'oklch(0.25 0.08 250)', r: 4 }}
              name="Bookings"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
