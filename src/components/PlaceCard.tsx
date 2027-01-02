import type { Place } from '@neatnest/lib/inventory'
import { plural } from '@neatnest/lib/text'
import { Scene } from './Scene'

export function PlaceCard({ place, onClick }: { place: Place; onClick: () => void }) {
  const { name, hue, scene, containerCount, objectCount } = place

  return (
    <button
      type="button"
      data-hue={hue}
      onClick={onClick}
      className="bg-hue text-hue-ink relative flex h-28 w-full flex-none flex-col justify-end overflow-hidden rounded-[28px] px-5 py-[18px] text-left"
    >
      <Scene name={scene} className="right-3.5 w-[min(140px,calc(100%-210px))]" />
      <span
        className={`relative line-clamp-2 max-w-[180px] leading-[1.1] font-semibold break-words ${name.length > 12 ? 'text-[23px]' : 'text-[27px]'}`}
      >
        {name}
      </span>
      <span className="relative text-base font-medium">
        {plural(containerCount, 'container', 'containers')},{' '}
        {plural(objectCount, 'objeto', 'objetos')}
      </span>
    </button>
  )
}
