'use client'

import { useLayoutEffect, useRef } from 'react'
import { takeDirection } from '@neatnest/lib/navigation'

export function Screen({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const direction = takeDirection()
    if (!direction || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    ref.current?.animate(
      [
        { transform: `translateX(${direction * 110}px)`, opacity: 0.2 },
        { transform: 'translateX(0)', opacity: 1 },
      ],
      { duration: 260, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
    )
  }, [])

  return (
    <main
      ref={ref}
      className={`relative mx-auto min-h-svh w-full max-w-[560px] pb-[calc(var(--bottom)+108px)] ${className}`}
    >
      {children}
    </main>
  )
}
