import { Suspense } from 'react'
import { PlaceScreen } from '@neatnest/components/PlaceScreen'

export default function SectionPage() {
  return (
    <Suspense>
      <PlaceScreen space="work" />
    </Suspense>
  )
}
