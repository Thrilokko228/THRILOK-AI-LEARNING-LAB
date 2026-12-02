import React, { useEffect, useMemo, useState } from "react";
import { getLesson } from "../data/lessonBlueprint.js";

/**
 * Turns the actual lesson explanation into a selectable visual sequence.
 * Every node is sourced from that topic's authored algorithm steps, so the
 * diagram explains the lesson rather than showing unrelated decoration.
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
          <span className="eyebrow">SEE THE IDEA · {topic.category.toUpperCase()}</span>
          <h2 id="visual-explanation-title">How {topic.name} works</h2>
          <p>Follow the real steps of this method. Select a stage to see what happens at that point.</p>
        </div>
        <span className="visual-step-count">{steps.length} stages</span>
      </div>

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
        <p className="visual-detail-hint">Think about the input to this stage, the operation being performed, and the result passed to the next stage.</p>
        <div className="visual-explanation-actions">
          <button type="button" className="secondary" onClick={() => setActive((value) => Math.max(0, value - 1))} disabled={active === 0}>← Previous</button>
          <button type="button" onClick={() => setActive((value) => Math.min(steps.length - 1, value + 1))} disabled={active === steps.length - 1}>Next stage →</button>
          <button type="button" className="secondary" onClick={() => setActive(0)}>↺ Start again</button>
        </div>
      </div>
    </section>
  );
}
