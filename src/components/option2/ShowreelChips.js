import { TONES } from "@/components/service/Icon";
import s from "./ShowreelChips.module.css";

/** Client results that pop in and float around the hero showreel. */
export default function ShowreelChips({ chips }) {
  return (
    <ul className={s.chips} aria-label="Client results">
      {chips.map(({ value, label, tone }) => (
        <li key={value} style={{ "--tone": TONES[tone] }}>
          <strong>{value}</strong>
          {label}
        </li>
      ))}
    </ul>
  );
}
