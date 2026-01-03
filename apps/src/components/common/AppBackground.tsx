// components/common/AppBackground.tsx
import { LinearGradient } from 'expo-linear-gradient'

export default function AppBackground({ children }: { children: React.ReactNode }) {
  return (
    <LinearGradient
      colors={['#ECFDF5', '#F0FDF4', '#FFFFFF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1 }}
    >
      {children}
    </LinearGradient>
  )
}
