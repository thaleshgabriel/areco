import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import X from 'lucide-react/icons/x'

type DialogProps = { title: string; onDismiss: () => void; children: ReactNode; icon?: ReactNode }

export function Dialog({ title, onDismiss, children, icon }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    dialog.querySelector<HTMLElement>('[data-initial-focus]')?.focus()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onDismiss()
      }}
    >
      <div className="dialog-head flex items-start justify-between">
        <div className="feature-icon" aria-hidden="true">
          {icon}
        </div>
        <button className="icon-button" type="button" aria-label="Fechar" onClick={onDismiss}>
          <X size={18} />
        </button>
      </div>
      <h2 id={titleId}>{title}</h2>
      {children}
    </dialog>
  )
}
