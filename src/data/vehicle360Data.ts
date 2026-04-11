export interface Vehicle360Data {
  vehicleId: string
  frames: string[]
  frameCount: number
  interiorFeatures: string[]
}

const generateInteriorFrames = (baseUrl: string, count: number = 36) => {
  return Array.from({ length: count }, (_, i) => 
    `${baseUrl}&sat=${-20 + (i * 2)}&bri=${-5 + (i * 0.5)}`
  )
}

export const vehicle360Sequences: Record<string, Vehicle360Data> = {
  '1': {
    vehicleId: '1',
    frameCount: 36,
    interiorFeatures: ['Premium Leather', 'Panoramic Roof', 'Climate Control', 'Ambient Lighting'],
    frames: generateInteriorFrames('https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1400&h=900&fit=crop&q=85&auto=format')
  },
  '2': {
    vehicleId: '2',
    frameCount: 36,
    interiorFeatures: ['Executive Drive', 'Sky Lounge', 'Harman Kardon', 'Gesture Control'],
    frames: generateInteriorFrames('https://images.unsplash.com/photo-1578654267956-34a3969304f1?w=1400&h=900&fit=crop&q=85&auto=format')
  },
  '3': {
    vehicleId: '3',
    frameCount: 36,
    interiorFeatures: ['Autopilot', 'Minimalist Design', 'Premium Audio', 'Glass Roof'],
    frames: generateInteriorFrames('https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=1400&h=900&fit=crop&q=85&auto=format')
  },
  'default': {
    vehicleId: 'default',
    frameCount: 36,
    interiorFeatures: ['Premium Interior', 'Climate Control', 'Advanced Safety', 'Comfort Seats'],
    frames: generateInteriorFrames('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&h=900&fit=crop&q=85&auto=format')
  }
}

export function get360Data(vehicleId: string): Vehicle360Data {
  return vehicle360Sequences[vehicleId] || vehicle360Sequences.default
}
