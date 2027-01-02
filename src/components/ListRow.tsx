import type { Hue } from '@neatnest/lib/looks'
import { Icon } from './Icon'

export function ListRow({
  title,
  subtitle,
  badge,
  hue,
  onClick,
}: {
  title: string
  subtitle?: string
  badge?: number
  hue: Hue
  onClick: () => void
}) {
  return (
    <button
      type="button"
      data-row
      onClick={onClick}
      className="bg-card flex h-16 w-full flex-none items-center gap-3.5 rounded-[20px] px-4 text-left"
    >
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-lg leading-tight font-semibold">{title}</span>
        {subtitle && (
          <span className="text-muted truncate text-[15px] leading-[1.35] font-medium">
            {subtitle}
          </span>
        )}
      </span>
      <span
        data-hue={hue}
        className="bg-hue text-hue-ink flex h-8 min-w-9 flex-none items-center justify-center rounded-full px-2 text-base font-semibold"
      >
        {badge ?? <Icon name="next" size={18} weight={2.4} />}
      </span>
    </button>
  )
}
