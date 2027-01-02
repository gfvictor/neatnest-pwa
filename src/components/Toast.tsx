'use client'

import { notice } from '@neatnest/lib/feedback'
import { useStore } from '@neatnest/lib/store'

export function Toast() {
  const current = useStore(notice)

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-[calc(var(--bottom)+82px)] z-20 mx-auto max-w-[528px]"
    >
      {current && (
        <div className="animate-fade-in bg-toast text-toast-ink pointer-events-auto flex min-h-[52px] items-center justify-between rounded-[18px] py-1 pr-2 pl-[18px] font-semibold">
          <span className="py-2">{current.text}</span>
          {current.undo && (
            <button
              type="button"
              onClick={current.undo}
              className="min-h-11 flex-none px-3 font-bold underline"
            >
              Desfazer
            </button>
          )}
        </div>
      )}
    </div>
  )
}
