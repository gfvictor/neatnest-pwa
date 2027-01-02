import { Suspense } from 'react'
import { PlaceScreen } from '@neatnest/components/PlaceScreen'

export default function RoomPage() {
  return (
    <Suspense>
      <PlaceScreen space="home" />
    </Suspense>
  )
}
