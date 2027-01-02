'use client'

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react'

const DRAG_TO_CLOSE = 90
const EXIT = { duration: 200, easing: 'ease-in', fill: 'forwards' } as const

export function Sheet({
  title,
  onClose,
  children,
}: {
  title: string
  onClose: () => void
  children: (close: () => void) => ReactNode
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const drag = useRef<number | null>(null)
  const finish = useRef(onClose)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    finish.current = onClose
  }, [onClose])

  useLayoutEffect(() => {
    const element = dialog.current
    if (element && !element.open) element.showModal()
  }, [])

  useEffect(() => {
    const viewport = window.visualViewport
    if (!viewport) return
    const fit = () => {
      const hidden = window.innerHeight - viewport.height - viewport.offsetTop
      dialog.current?.style.setProperty('--keyboard', `${Math.max(0, hidden)}px`)
    }
    fit()
    viewport.addEventListener('resize', fit)
    viewport.addEventListener('scroll', fit)
    return () => {
      viewport.removeEventListener('resize', fit)
      viewport.removeEventListener('scroll', fit)
    }
  }, [])

  const close = () => setLeaving(true)

  useEffect(() => {
    if (!leaving || !panel.current) return
    dialog.current?.animate([{ backgroundColor: 'transparent' }], EXIT)
    const slide = panel.current.animate([{ transform: 'translateY(100%)' }], EXIT)
    slide.onfinish = () => finish.current()
    return () => {
      slide.onfinish = null
    }
  }, [leaving])

  const follow = (event: PointerEvent) => {
    if (drag.current === null || !panel.current) return
    panel.current.style.transform = `translateY(${Math.max(0, event.clientY - drag.current)}px)`
  }

  const release = (event: PointerEvent) => {
    if (drag.current === null || !panel.current) return
    const distance = event.clientY - drag.current
    drag.current = null
    if (distance > DRAG_TO_CLOSE) return close()
    panel.current.animate([{ transform: 'translateY(0)' }], { duration: 160, easing: 'ease-out' })
    panel.current.style.transform = ''
  }

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && close()}
      className="animate-fade-in text-ink fixed inset-0 m-0 flex h-dvh max-h-none w-full max-w-none items-end justify-center overflow-hidden bg-[rgb(20_20_20/0.45)] pb-(--keyboard)"
    >
      <div
        ref={panel}
        className="animate-sheet-in bg-sheet flex max-h-[calc(100dvh-var(--keyboard,0px)-var(--top)-12px)] w-full max-w-[560px] flex-col rounded-t-[32px]"
      >
        <div
          onPointerDown={(event) => {
            drag.current = event.clientY
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
          onPointerMove={follow}
          onPointerUp={release}
          onPointerCancel={release}
          className="flex-none touch-none px-5 pt-3 pb-3.5"
        >
          <div aria-hidden="true" className="bg-line mx-auto mb-4 h-[5px] w-11 rounded-full" />
          <h2 className="text-[28px] leading-[1.1] font-semibold break-words">{title}</h2>
        </div>
        <div className="overflow-y-auto overscroll-contain px-5 pt-0.5 pb-[calc(var(--bottom)+10px)]">
          {children(close)}
        </div>
        <button type="button" onClick={close} className="sr-only">
          Fechar painel
        </button>
      </div>
    </dialog>
  )
}
