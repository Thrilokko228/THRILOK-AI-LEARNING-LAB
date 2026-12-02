import React, { useEffect, useMemo, useState } from "react";
import { getLesson } from "../data/lessonBlueprint.js";

/**
 * Makes the lesson's actual definition, purpose, example and algorithm steps
 * visible together. The diagram is a teaching aid linked to the selected step.
 */
export default function VisualExplanation({ topic }) {
  const lesson = useMemo(
    () => getLesson(topic.name, topic.category),
    [topic.name, topic.category]
  );
  const steps = lesson.steps?.length ? lesson.steps : lesson.visualSteps;
  const [active, setActive] = useState(0);

  useEffect(() => setActive(0), [topic.name]);

  const current = steps[Math.min(active, steps.length - 1)];
  const progress = Math.round(((active + 1) / steps.length) * 100);

  return (
    <section className="visual-explanation" aria-labelledby="visual-explanation-title">
      <div className="visual-explanation-heading">
        <div>
          <span className="eyebrow">UNDERSTAND IT VISUALLY · {topic.category.toUpperCase()}</span>
          <h2 id="visual-explanation-title">How {topic.name} works</h2>
          <p>First understand the idea, then follow the visual process and experiment with the parameters below.</p>
        </div>
        <span className="visual-step-count">{steps.length} stages</span>
      </div>

      <div className="core-concept-card">
        <div className="core-concept-copy">
          <span className="concept-kicker">THE CORE CONCEPT</span>
          <h3>What does {topic.name} mean?</h3>
          <p>{lesson.definition}</p>
        </div>
        <div className="concept-purpose">
          <span className="concept-kicker">WHY IT MATTERS</span>
          <p>{lesson.why}</p>
        </div>
        <div className="concept-example">
          <span className="concept-kicker">SMALL EXAMPLE</span>
          <p>{lesson.example}</p>
        </div>
      </div>

      <div className="visual-model" aria-label={"Visual model of " + topic.name}>
        <div className="visual-model-node">
          <span>01 · INPUT</span>
          <b>Data</b>
          <small>Features / tokens / state</small>
        </div>
        <span className="visual-model-arrow" aria-hidden="true">→</span>
        <div className="visual-model-node visual-model-active">
          <span>02 · METHOD</span>
          <b>{topic.name}</b>
          <small>{current}</small>
        </div>
        <span className="visual-model-arrow" aria-hidden="true">→</span>
        <div className="visual-model-node">
          <span>03 · OUTPUT</span>
          <b>Result</b>
          <small>Prediction / representation / action</small>
        </div>
      </div>

      <div className="visual-flow-label">EXPLORE THE PROCESS · SELECT ANY STAGE</div>
      <div className="visual-flow" aria-label={topic.name + " process diagram"}>
        {steps.map((step, index) => (
          <React.Fragment key={index}>
            <button
              type="button"
              className={"visual-flow-step" + (active === index ? " is-active" : index < active ? " is-complete" : "")}
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              aria-label={"Stage " + (index + 1) + ": " + step}
            >
              <span className="visual-flow-number">{index < active ? "✓" : String(index + 1).padStart(2, "0")}</span>
              <span className="visual-flow-label">{step}</span>
            </button>
            {index < steps.length - 1 && <span className={"visual-flow-connector" + (index < active ? " passed" : "")} aria-hidden="true">→</span>}
          </React.Fragment>
        ))}
      </div>

      <div className="visual-explanation-detail" aria-live="polite">
        <div className="visual-detail-topline">
          <span>STAGE {active + 1} OF {steps.length}</span>
          <span>{progress}% through the process</span>
        </div>
        <div className="visual-detail-track"><i style={{ width: progress + "%" }} /></div>
        <h3>{current}</h3>
        <p>{lesson.definition}</p>
        <p className="visual-detail-hint">Follow the input, understand the operation in this stage, and observe how its result is used by the next stage.</p>
        <div className="visual-explanation-actions">
          <button type="button" className="secondary" onClick={() => setActive((value) => Math.max(0, value - 1))} disabled={active === 0}>← Previous</button>
          <button type="button" onClick={() => setActive((value) => Math.min(steps.length - 1, value + 1))} disabled={active === steps.length - 1}>Next stage →</button>
          <button type="button" className="secondary" onClick={() => setActive(0)}>↺ Start again</button>
        </div>
      </div>
    </section>
  );
}
