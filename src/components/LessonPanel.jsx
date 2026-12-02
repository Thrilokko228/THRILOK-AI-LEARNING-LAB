import React, { useMemo, useState } from "react";
import { getLesson } from "../data/lessonBlueprint.js";
import { pythonLessonExamples } from "../data/pythonLessonExamples.js";

function ProcessDiagram({ steps }) {
  const [activeStep, setActiveStep] = useState(0);
  const labels = steps.length ? steps : ["Understand the input", "Apply the method", "Inspect the result"];
  const active = Math.min(activeStep, labels.length - 1);
  return <div className="interactive-process">
    <div className="lesson-flow" aria-label={"Learning workflow with " + labels.length + " steps"}>
      {labels.map((step, i) => <React.Fragment key={i}>
        <button type="button" className={"lesson-flow-node " + (active === i ? "active" : active > i ? "visited" : "")} aria-current={active === i ? "step" : undefined} onClick={() => setActiveStep(i)}>
          <small>STEP {i + 1}</small><b>{step}</b>
        </button>
        {i < labels.length - 1 && <span className="lesson-flow-arrow" aria-hidden="true">→</span>}
      </React.Fragment>)}
    </div>
    <div className="process-step-detail" aria-live="polite"><span>NOW EXPLORING · STEP {active + 1} OF {labels.length}</span><b>{labels[active]}</b><p>Focus on this stage before moving forward. Identify its inputs, the operation being performed and the output passed to the next stage.</p></div>
    <div className="actions">
      <button type="button" className="secondary" onClick={() => setActiveStep((v) => Math.max(0, v - 1))} disabled={active === 0}>← Previous step</button>
      <button type="button" onClick={() => setActiveStep((v) => Math.min(labels.length - 1, v + 1))} disabled={active === labels.length - 1}>Next step →</button>
      <button type="button" className="secondary" onClick={() => setActiveStep(0)}>↺ Restart</button>
    </div>
  </div>;
}

export default function LessonPanel({ topic, tab }) {
  const lesson = useMemo(() => getLesson(topic.name, topic.category), [topic.name, topic.category]);
  const pythonExample = pythonLessonExamples[topic.name];
  const [answer, setAnswer] = useState(null);
  const [revealed, setRevealed] = useState(false);
  if (tab === "Visualize") return null;

  return <section className="lesson-panel">
    <div className="lesson-panel-heading">
      <div><span className="eyebrow">LESSON GUIDE · {lesson.category.toUpperCase()}</span><h2>{lesson.title}</h2></div>
      <span className={"lesson-state " + (lesson.status !== "outline" ? "seed" : "outline")}>{lesson.status === "content-seed" ? "DETAILED CONTENT SEED" : lesson.status === "worked-example" ? "WORKED EXAMPLE ADDED" : "STRUCTURED OUTLINE"}</span>
    </div>
    {tab === "Concepts" && <>
      <div className="lesson-block"><h3>01 · Simple definition</h3><p>{lesson.definition}</p></div>
      <div className="lesson-block"><h3>02 · Why does it matter?</h3><p>{lesson.why}</p></div>
      <div className="lesson-block"><h3>03 · How it works</h3><ol>{lesson.steps.map((s,i)=><li key={i}>{s}</li>)}</ol></div>
      <div className="lesson-block"><h3>04 · Visual workflow</h3><ProcessDiagram steps={lesson.visualSteps}/><p className="hint">Select any stage or use the step controls to explore the sequence. The highlighted stage updates as you move through the workflow.</p></div>
      <div className="lesson-block"><h3>05 · Worked example</h3><p>{lesson.example}</p></div>
    </>}
    {tab === "Mathematics" && <>
      <div className="lesson-block"><h3>Mathematical idea</h3><div className="lesson-equation">{lesson.formula}</div><p>{lesson.symbols}</p></div>
      <div className="lesson-block"><h3>How to study the equation</h3><ol><li>Identify the input values and model parameters.</li><li>Substitute a small numerical example.</li><li>Calculate each operation in order.</li><li>Interpret what the result means for the original problem.</li><li>Check assumptions, units and edge cases.</li></ol></div>
      <p className="hint">Use the worked example above to substitute values one operation at a time. Check the assumptions and interpretation before applying the equation to real data.</p>
    </>}
    {tab === "Python Code" && <>
      <div className="lesson-block"><h3>Implementation roadmap</h3><p>Start with a tiny dataset, implement the main steps in plain Python, inspect intermediate values, then compare your result with a trusted library implementation.</p><ol><li>Import only the libraries needed.</li><li>Create a small, understandable dataset.</li><li>Implement or call the algorithm.</li><li>Print intermediate values and final output.</li><li>Test one normal case and one edge case.</li></ol></div>
      <div className="lesson-block"><h3>Runnable Python demonstration</h3><p>{pythonExample?.note || "A small numerical demonstration of the core calculation."}</p><pre>{pythonExample?.code || "# Example is being prepared for this topic."}</pre><h3>Expected output</h3><pre>{pythonExample?.output || "Output not yet verified."}</pre><p className="hint">These are small teaching demonstrations, not full production training pipelines. Copy the code into a Python 3 file and run it. Compare your result with the expected output.</p></div>
    </>}
    {tab === "Practice" && <>
      <div className="lesson-block"><h3>Quick knowledge check</h3><p>{lesson.quiz.q}</p><div className="lesson-choices">{lesson.quiz.options.map((option,i)=><button key={i} className={answer===i?"selected":""} onClick={()=>{setAnswer(i);setRevealed(false)}}>{String.fromCharCode(65+i)}. {option}</button>)}</div><button className="lesson-check" disabled={answer===null} onClick={()=>setRevealed(true)}>Check answer</button>{revealed&&<p className={answer===lesson.quiz.answer?"quiz-correct":"quiz-incorrect"}>{answer===lesson.quiz.answer?"Correct! ":"Not quite. "}{lesson.quiz.explain}</p>}</div>
      <div className="lesson-block"><h3>Practice task</h3><p>Reproduce the Python demonstration for {lesson.title}. Change at least one input or parameter, predict the output before running it, then explain why the result changed.</p><ol><li>Write down the inputs and expected output.</li><li>Change one value while keeping the others fixed.</li><li>Run the code and compare the actual result with your prediction.</li><li>Explain one assumption and one limitation of this miniature example.</li></ol></div>
      <div className="lesson-block"><h3>Interview question</h3><p>{lesson.interview}</p></div>
    </>}
  </section>;
}
