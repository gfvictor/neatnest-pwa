import { Footer } from './Footer'
import { Logo } from './Logo'

export function Splash() {
  return (
    <div className="relative grid min-h-svh place-items-center p-5">
      <Logo className="w-full max-w-[400px]" />
      <Footer />
    </div>
  )
}
