import { useId, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Check, CircleCheck, TrendingUp } from "lucide-react";
import { Link } from "react-router";
import { stages } from "./content";
import {
  calculate,
  carryUrl,
  count,
  defaults,
  disclaimer,
  limits,
  money,
  normalize,
  type Assumptions,
} from "./revenue";
import { SectionIntro } from "./ui";

export function Method() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const stage = stages[selected];
  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = stages.length - 1;
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % stages.length
        : event.key === "ArrowLeft"
          ? (index + last) % stages.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    setSelected(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }
  return (
    <section className="section method">
      <div className="wrap">
        <SectionIntro
          label="03 / THE SENNEXA METHOD"
          title={
            <>
              Good work starts <em>before the build.</em>
            </>
          }
          text="Four stages take a project from the first business question to a solution your team can use and improve."
        />
        <div className="method-frame">
          <div className="method-tabs" role="tablist" aria-label="The Sennexa Method">
            {stages.map(({ title }, index) => (
              <button
                key={title}
                type="button"
                role="tab"
                id={`${id}-tab-${index}`}
                aria-controls={`${id}-stage-${index}`}
                aria-selected={selected === index}
                tabIndex={selected === index ? 0 : -1}
                data-passed={index <= selected}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => onKey(event, index)}
              >
                <span>0{index + 1}</span>
                {title}
              </button>
            ))}
          </div>
          {stages.map(({ title }, index) => (
            <div
              key={title}
              id={`${id}-stage-${index}`}
              className="method-panel"
              role="tabpanel"
              tabIndex={0}
              aria-labelledby={`${id}-tab-${index}`}
              hidden={selected !== index}
            >
              {selected === index && (
                <div className="method-content">
                  <div>
                    <span className="mono accent">STAGE 0{selected + 1} / 04</span>
                    <h3>{stage.title}</h3>
                    <p>{stage.summary}</p>
                  </div>
                  <div>
                    <span className="mono">WHAT WE DO</span>
                    <ul>
                      {stage.activities.map((activity) => (
                        <li key={activity}>
                          <Check size={16} aria-hidden />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="method-outcome">
                    <CircleCheck size={23} aria-hidden />
                    <span className="mono">WHAT YOU CAN EXPECT</span>
                    <p>{stage.outcome}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const fields: { key: keyof Assumptions; label: string; step: number; unit: string }[] = [
  { key: "visitors", label: "Monthly website visitors", step: 1, unit: "visitors" },
  { key: "current", label: "Current conversion rate", step: 0.01, unit: "%" },
  { key: "value", label: "Average client or transaction value", step: 0.01, unit: "KSh" },
  { key: "improved", label: "Assumed improved conversion rate", step: 0.01, unit: "%" },
];

export function Calculator() {
  const [input, setInput] = useState(
    () =>
      Object.fromEntries(
        Object.entries(defaults).map(([key, value]) => [key, String(value)]),
      ) as Record<keyof Assumptions, string>,
  );
  const raw = Object.fromEntries(
    Object.entries(input).map(([key, value]) => [key, Number(value)]),
  ) as Assumptions;
  const model = normalize(raw);
  const output = calculate(model);
  function settle(key: keyof Assumptions) {
    setInput((previous) => {
      const next = normalize(
        Object.fromEntries(
          Object.entries(previous).map(([name, value]) => [name, Number(value)]),
        ) as Assumptions,
      );
      return {
        ...previous,
        [key]: String(next[key]),
        ...(key === "current" ? { improved: String(next.improved) } : {}),
      };
    });
  }
  return (
    <section className="section calculator-section" id="calculator">
      <div className="wrap">
        <SectionIntro
          label="05 / REVENUE UPSIDE CALCULATOR"
          title={
            <>
              What could better conversion <em>be worth?</em>
            </>
          }
          text="Use your own numbers to see how a change in conversion rate could affect monthly enquiries and annual revenue."
        />
        <div className="calculator">
          <div className="calculator-inputs">
            <span className="mono accent">01 / YOUR ASSUMPTIONS</span>
            <h3>Model your opportunity.</h3>
            <div className="calc-fields">
              {fields.map(({ key, label, step, unit }) => (
                <label key={key}>
                  {label}
                  <span className="number-field">
                    <input
                      type="number"
                      min={key === "improved" ? model.current : 0}
                      max={limits[key]}
                      step={step}
                      value={input[key]}
                      onChange={(event) => setInput({ ...input, [key]: event.target.value })}
                      onBlur={() => settle(key)}
                    />
                    <span aria-hidden>{unit}</span>
                  </span>
                </label>
              ))}
            </div>
            {raw.improved < model.current && (
              <p className="field-note">
                The model uses at least the current conversion rate for the improved rate.
              </p>
            )}
          </div>
          <div className="calculator-results">
            <TrendingUp size={23} className="accent" aria-hidden />
            <span className="mono">02 / ESTIMATED UPSIDE</span>
            <div aria-live="polite">
              <span className="calc-annual-label">Estimated annual revenue upside</span>
              <strong className="calc-total">{money(output.annual)}</strong>
              <dl className="calc-details">
                <div>
                  <dt>Current monthly enquiries</dt>
                  <dd>{count(output.currentEnquiries)}</dd>
                </div>
                <div>
                  <dt>Projected monthly enquiries</dt>
                  <dd>{count(output.projected)}</dd>
                </div>
                <div>
                  <dt>Additional monthly enquiries</dt>
                  <dd>{count(output.additional)}</dd>
                </div>
                <div>
                  <dt>Estimated additional monthly revenue</dt>
                  <dd>{money(output.monthly)}</dd>
                </div>
              </dl>
            </div>
            <p className="field-note">{disclaimer}</p>
            <Link className="action action-primary" to={carryUrl(model)}>
              Let’s engineer your growth <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
