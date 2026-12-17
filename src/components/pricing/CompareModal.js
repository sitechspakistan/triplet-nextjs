"use client";

import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button";
import { ComparePlansTable, VersusTable } from "./PricingDetails";
import s from "./Pricing.module.css";

/**
 * Everything behind "Compare the plans" in one native <dialog> pop-up: the
 * plan table, us against freelancers and agencies, the enterprise offer, and
 * the guarantee and billing terms. Escape, the close button or a click on the
 * dimmed backdrop closes it.
 */
export default function CompareModal({ open, onClose, plans, compare, versus, enterprise, terms }) {
  const dialog = useRef(null);

  useEffect(() => {
    const el = dialog.current;
    if (open && !el.open) {
      el.showModal();
      el.scrollTop = 0;
    }
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className={s.modal}
      aria-labelledby="compare-title"
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
    >
      <div className={s.modalInner}>
        <div className={s.modalTop}>
          <h2 id="compare-title">Compare the plans</h2>
          <button type="button" className={s.modalClose} onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <ComparePlansTable plans={plans} rows={compare} />

        <h3 className={s.modalHeading}>
          {versus.title} {versus.accent}
        </h3>
        <VersusTable columns={versus.columns} rows={versus.rows} />

        <div className={s.enterprise}>
          <div>
            <p className={s.kicker}>{enterprise.kicker}</p>
            <h3>{enterprise.title}</h3>
          </div>
          <ul className={s.features}>
            {enterprise.points.map((p) => (
              <li key={p}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
          <Button href="/book-a-meeting" variant="hot">
            Contact us
          </Button>
        </div>

        <div className={s.terms}>
          <p className={s.guarantee}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" />
              <path d="M8.5 12l2.5 2.5 4.5-5" />
            </svg>
            {terms.guarantee}
          </p>
          <p>{terms.billing}</p>
        </div>
      </div>
    </dialog>
  );
}
