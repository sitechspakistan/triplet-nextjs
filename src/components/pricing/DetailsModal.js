"use client";

import { useRef } from "react";
import s from "./Pricing.module.css";

/**
 * A button that opens its content in a native <dialog> pop-up: Escape, the
 * close button or a click on the dimmed backdrop closes it.
 */
export default function DetailsModal({ label, title, children }) {
  const dialog = useRef(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className={s.detailsButton} onClick={() => dialog.current?.showModal()}>
        {label}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>

      <dialog
        ref={dialog}
        className={s.modal}
        aria-label={title}
        onClick={(e) => e.target === dialog.current && close()}
      >
        <div className={s.modalInner}>
          <div className={s.modalTop}>
            <h2>{title}</h2>
            <button type="button" className={s.modalClose} onClick={close} aria-label="Close">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
