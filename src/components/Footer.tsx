export function Footer() {
  return (
    <p className="text-auth-ink pointer-events-none absolute inset-x-0 bottom-(--bottom) text-center text-[8px] font-medium tracking-[0.5px]">
      © 2025 NeatNest - All Rights Reserved - v{process.env.NEXT_PUBLIC_VERSION}
    </p>
  )
}
