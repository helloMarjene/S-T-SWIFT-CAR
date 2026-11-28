"use client";

import { AlertTriangle, CheckCircle2, Trash2 } from "lucide-react";

interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void | Promise<void>;
  onCancel: () => void;
  busy?: boolean;
  variant?: "primary" | "danger" | "warning";
  footnote?: string;
}

export function ConfirmDialog({ title, message, confirmLabel, onConfirm, onCancel, busy = false, variant = "primary", footnote }: ConfirmDialogProps) {
  const Icon = variant === "danger" ? Trash2 : variant === "warning" ? AlertTriangle : CheckCircle2;
  const iconClass = variant === "warning" || variant === "danger" ? "confirm-modal-icon warn" : "confirm-modal-icon";
  const buttonClass = variant === "danger" ? "modal-button danger" : "modal-button blue";
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !busy) onCancel(); }}>
      <section className="confirm-modal" role="dialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-message">
        <span className={iconClass}><Icon size={20} /></span>
        <h2 id="confirm-title">{title}</h2>
        <p id="confirm-message">{message}</p>
        {footnote && <p style={{ marginTop: 10, fontSize: 10 }}>{footnote}</p>}
        <div className="modal-actions">
          <button className="modal-button" type="button" onClick={onCancel} disabled={busy}>{variant === "primary" ? "KEEP MY RECORDS" : "CANCEL"}</button>
          <button className={buttonClass} type="button" onClick={() => void onConfirm()} disabled={busy}>{busy ? "PLEASE WAIT…" : confirmLabel}</button>
        </div>
      </section>
    </div>
  );
}
