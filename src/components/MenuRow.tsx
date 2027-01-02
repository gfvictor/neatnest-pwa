import { Icon, type IconName } from './Icon'

export function MenuRow({
  icon,
  label,
  danger,
  onClick,
}: {
  icon: IconName
  label: string
  danger?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-14 w-full items-center gap-3.5 px-1 text-left text-lg font-semibold ${danger ? 'text-danger' : ''}`}
    >
      <Icon name={icon} size={22} />
      {label}
    </button>
  )
}
