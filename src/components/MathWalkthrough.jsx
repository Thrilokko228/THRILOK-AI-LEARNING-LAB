import React,{useMemo} from "react";
import {getLesson} from "../data/lessonBlueprint.js";
import {workedExamples} from "../data/workedExamples.js";
import {pythonLessonExamples} from "../data/pythonLessonExamples.js";

export default function MathWalkthrough({topic}){
 const lesson=useMemo(()=>getLesson(topic.name,topic.category),[topic.name,topic.category]);
 const example=workedExamples[topic.name];
 const python=pythonLessonExamples[topic.name];
 const numericalExample=example?.example||lesson.example;
 const formula=example?.formula||lesson.formula;
 const symbols=example?.symbols||lesson.symbols;
 return <section className="math-walkthrough" aria-labelledby="math-walkthrough-title">
  <span className="eyebrow">NUMERICAL WALKTHROUGH · {topic.name.toUpperCase()}</span>
  <h2 id="math-walkthrough-title">Connect the equation to a calculation</h2>
  <div className="math-walkthrough-block"><h3>1 · Start with the equation</h3><div className="lesson-equation">{formula}</div><p>{symbols}</p></div>
  <div className="math-walkthrough-block"><h3>2 · Substitute and calculate</h3><p>{numericalExample}</p><p className="hint">Write each supplied value beside its matching symbol. Follow the arithmetic in order, keeping units and assumptions consistent.</p></div>
  <div className="math-walkthrough-block"><h3>3 · Verify with Python</h3><p>{python.note}</p><pre>{python.code}</pre><h4>Expected output (verified in CI)</h4><pre>{python.output}</pre></div>
  <p className="hint">This is a compact numerical walkthrough and executable cross-check. It does not replace a full proof or derivation of every algorithm.</p>
 </section>;
}
