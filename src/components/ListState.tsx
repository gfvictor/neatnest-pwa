import { Icon } from './Icon'

export function LoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert" className="text-muted my-7 flex flex-col items-center gap-3 text-center">
      <p className="font-medium">Não deu para carregar. Confira a conexão.</p>
      <button
        type="button"
        onClick={onRetry}
        className="bg-soft text-ink flex min-h-11 items-center gap-2 rounded-full px-5 font-semibold"
      >
        <Icon name="swap" size={20} />
        Tentar de novo
      </button>
    </div>
  )
}

export function LoadingRows({ height }: { height: string }) {
  return (
    <div aria-label="Carregando" role="status" className="flex flex-col gap-2.5">
      {[0, 1, 2].map((row) => (
        <div key={row} className={`bg-card animate-pulse rounded-[20px] ${height}`} />
      ))}
    </div>
  )
}
