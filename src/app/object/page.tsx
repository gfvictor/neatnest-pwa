import { Suspense } from 'react'
import { ObjectScreen } from '@neatnest/components/ObjectScreen'

export default function ObjectPage() {
  return (
    <Suspense>
      <ObjectScreen />
    </Suspense>
  )
}
