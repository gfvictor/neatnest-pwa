export function FormError({ text }: { text: string }) {
  return (
    text && (
      <p role="alert" className="text-danger text-[15px] font-semibold">
        {text}
      </p>
    )
  )
}
