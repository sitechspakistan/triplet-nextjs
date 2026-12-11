import Accent from "@/components/ui/Accent";
import { TONES } from "@/components/service/Icon";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./Pricing.module.css";

function Cell({ value }) {
  if (value === true)
    return (
      <svg className={s.yes} viewBox="0 0 24 24" role="img" aria-label="Included">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    );
  if (value === false)
    return (
      <svg className={s.no} viewBox="0 0 24 24" role="img" aria-label="Not included">
        <path d="M7 7l10 10M17 7L7 17" />
      </svg>
    );
  return value;
}

/** Side-by-side plan comparison. Scrolls sideways on small screens. */
export function ComparePlans({ plans, rows }) {
  return (
    <section className={ui.band} aria-labelledby="compare-title">
      <div className={ui.wrap}>
        <h2 id="compare-title" className={s.sectionTitle} data-reveal>
          Compare <Accent tone="orange">the plans.</Accent>
        </h2>
        <div className={s.tableWrap} data-reveal>
          <table className={s.table}>
            <thead>
              <tr>
                <td />
                {plans.map(({ id, name, tone, popular }) => (
                  <th key={id} scope="col" className={cx(popular && s.colPopular)} style={{ "--tone": TONES[tone] }}>
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, ...values]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {values.map((v, i) => (
                    <td key={plans[i].id} className={cx(plans[i].popular && s.colPopular)}>
                      <Cell value={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** What a credit buys, plus the add-ons. */
export function Credits({ title, accent, lead, items, addOns }) {
  return (
    <section className={cx(ui.band, ui.light, s.creditsBand)} aria-labelledby="credits-title">
      <div className={cx(ui.wrap, s.creditsGrid)}>
        <div>
          <h2 id="credits-title" data-reveal>
            {title} <Accent tone="red">{accent}</Accent>
          </h2>
          <p className={s.creditsLead}>{lead}</p>
          <div className={s.addOns}>
            <h3>Add-ons</h3>
            <dl>
              {addOns.map(({ label, price }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{price}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <ul className={s.credits}>
          {items.map(({ credits, title: name, text, tone }) => (
            <li key={name} style={{ "--tone": TONES[tone] }} data-reveal>
              <p className={s.creditCount}>
                <strong>{credits}</strong>
                {credits === 1 ? "credit" : "credits"}
              </p>
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Creative Triplet against freelancers and traditional agencies. */
export function Versus({ title, accent, columns, rows }) {
  return (
    <section className={ui.band} aria-labelledby="versus-title">
      <div className={ui.wrap}>
        <h2 id="versus-title" className={s.sectionTitle} data-reveal>
          {title} <Accent tone="orange">{accent}</Accent>
        </h2>
        <div className={s.tableWrap} data-reveal>
          <table className={cx(s.table, s.versus)}>
            <thead>
              <tr>
                <td />
                {columns.map((c, i) => (
                  <th key={c} scope="col" className={cx(i === 0 && s.colPopular)} style={{ "--tone": "var(--coral)" }}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, ...values]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {values.map((v, i) => (
                    <td key={columns[i]} className={cx(i === 0 && s.colPopular)}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
