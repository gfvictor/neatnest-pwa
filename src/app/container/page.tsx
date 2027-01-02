import { Suspense } from 'react'
import { ContainerScreen } from '@neatnest/components/ContainerScreen'

export default function ContainerPage() {
  return (
    <Suspense>
      <ContainerScreen />
    </Suspense>
  )
}
