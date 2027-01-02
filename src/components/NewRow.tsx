import { Icon } from './Icon'

export function NewRow({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="border-line text-muted flex h-16 w-full flex-none items-center justify-center gap-3.5 rounded-[20px] border-2 border-dashed font-semibold"
    >
      <Icon name="plus" size={20} />
      {label}
    </button>
  )
}
