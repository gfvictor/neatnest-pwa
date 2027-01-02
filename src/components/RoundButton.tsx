import { Icon, type IconName } from './Icon'

export function RoundButton({
  icon,
  label,
  onClick,
  className,
}: {
  icon: IconName
  label: string
  onClick: () => void
  className: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex size-11 flex-none items-center justify-center rounded-full ${className}`}
    >
      <Icon name={icon} />
    </button>
  )
}
