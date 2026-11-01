import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Icon } from '../components/SelectionBar/icons.tsx';

/** A nonmodal disclosure: Escape, outside click, and tabbing away close it. */
export function WorkspacePopover({ label, trigger, className = '', children }: {
  label: string;
  trigger: ReactNode;
  className?: string;
  children: (close: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  const close = () => { setOpen(false); button.current?.focus(); };
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape, true);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape, true);
    };
  }, [open]);
  return <div className={`workspace-popover ${className}`} ref={root} onBlur={event => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
  }}>
    <button type="button" className="workspace-trigger" ref={button} aria-label={label} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
      <span>{trigger}</span><Icon name="chevron" size={16} />
    </button>
    {open && <div className="workspace-popover-body" id={id} role="region" aria-label={label}>{children(close)}</div>}
  </div>;
}
