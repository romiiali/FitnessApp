import { useCallback, useEffect, useRef } from "react";
import Button from "./Button";
import Modal from "./Modal";

// Asks before something that cannot be undone. First focus goes to Cancel,
// so pressing Enter by accident does not delete anything.
export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Delete",
  danger = true,
  busy = false,
  onConfirm,
  onCancel,
}) {
  const cancelRef = useRef(null);
  const latest = useRef({ busy, onCancel });
  latest.current = { busy, onCancel };

  // Stable close handler: Modal re-runs its focus effect when onClose changes.
  const handleClose = useCallback(() => {
    if (!latest.current.busy) latest.current.onCancel();
  }, []);

  useEffect(() => {
    if (open) cancelRef.current?.focus();
  }, [open]);

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={title}
      footer={
        <>
          <Button ref={cancelRef} variant="secondary" onClick={handleClose} disabled={busy}>
            Cancel
          </Button>
          <Button variant={danger ? "danger" : "primary"} onClick={onConfirm} disabled={busy}>
            {busy ? "Working…" : confirmLabel}
          </Button>
        </>
      }
    >
      <p className="text-sm text-slate-600">{message}</p>
    </Modal>
  );
}
