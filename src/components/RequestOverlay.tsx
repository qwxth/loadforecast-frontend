import { useEffect, useRef } from 'react';
import { Spinner } from 'react-bootstrap';
import { useAppSelector } from '../store';

export default function RequestOverlay() {
  const pending = useAppSelector((state) => state.auth.busy || Object.keys(state.requests.pending).length > 0);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (pending && !dialog.open) dialog.showModal();
    if (!pending && dialog.open) dialog.close();
  }, [pending]);
  return (
    <dialog ref={ref} className="border-0 rounded px-4 py-3" onCancel={(event) => event.preventDefault()}>
      <div role="status" className="d-flex align-items-center gap-2">
        <Spinner size="sm" aria-hidden="true" /> Загрузка…
      </div>
    </dialog>
  );
}
