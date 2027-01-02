import { useId, type ComponentProps } from 'react'

export function Field({ label, ...input }: { label: string } & ComponentProps<'input'>) {
  const id = useId()

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-muted text-[15px] font-semibold">
        {label}
      </label>
      <input
        id={id}
        type="text"
        autoComplete="off"
        maxLength={80}
        className="bg-soft min-h-[52px] w-full rounded-2xl px-4 text-lg font-medium"
        {...input}
      />
    </div>
  )
}
