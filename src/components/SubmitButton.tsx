export function SubmitButton({ label, busy }: { label: string; busy: boolean }) {
  return (
    <div className="rounded-[22px] bg-(image:--brand) px-0.5 pt-0.5 pb-[5px]">
      <button
        type="submit"
        disabled={busy}
        className="bg-cta min-h-[54px] w-full rounded-[20px] text-[19px] font-semibold disabled:opacity-70"
      >
        {busy ? 'Salvando...' : label}
      </button>
    </div>
  )
}
