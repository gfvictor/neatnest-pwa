import { Icon } from './Icon'

const MAX = 99_999
const button =
  'bg-step text-ink flex size-11 flex-none items-center justify-center rounded-full disabled:opacity-40'

export function Stepper({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        aria-label="Diminuir quantidade"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className={button}
      >
        <Icon name="minus" size={20} weight={2.4} />
      </button>
      <input
        aria-label="Quantidade"
        inputMode="numeric"
        autoComplete="off"
        value={value}
        onFocus={(event) => event.target.select()}
        onChange={(event) => onChange(Math.min(MAX, Number(event.target.value.replace(/\D/g, ''))))}
        onBlur={() => value < 1 && onChange(1)}
        style={{ width: `${Math.max(2, String(value).length) + 1}ch` }}
        className="h-11 rounded-xl bg-transparent text-center text-2xl font-semibold"
      />
      <button
        type="button"
        aria-label="Aumentar quantidade"
        disabled={value >= MAX}
        onClick={() => onChange(value + 1)}
        className={button}
      >
        <Icon name="plus" size={20} weight={2.4} />
      </button>
    </div>
  )
}
