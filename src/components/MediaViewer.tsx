import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import TurntableModel from './TurntableModel';

export function ModelViewer({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog className="detail" ref={dialog} aria-labelledby="detail-title" onCancel={onClose}>
      <div className="detail-header">
        <h2 id="detail-title">London Telephone Box</h2>
        <button autoFocus type="button" className="icon-button" aria-label="Schließen" onClick={onClose}><X /></button>
      </div>
      <div className="detail-media"><TurntableModel expanded /></div>
    </dialog>
  );
}
