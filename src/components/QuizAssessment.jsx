import React,{useMemo,useState} from "react";
import {buildTopicQuiz} from "../data/quizBank.js";
export default function QuizAssessment({topic}){
 const questions=useMemo(()=>buildTopicQuiz(topic.name,topic.category),[topic.name,topic.category]);
 const [answers,setAnswers]=useState({}),[submitted,setSubmitted]=useState(false);
 const score=questions.reduce((sum,q,i)=>sum+(answers[i]===q.answer?1:0),0);
 return <section className="quiz-assessment" aria-labelledby="assessment-title">
  <div className="quiz-assessment-heading"><div><span className="eyebrow">KNOWLEDGE CHECK · 3 QUESTIONS</span><h2 id="assessment-title">{topic.name} assessment</h2></div><span className="quiz-count">{Object.keys(answers).length}/3 answered</span></div>
  {questions.map((q,i)=><fieldset className="quiz-question" key={q.id} disabled={submitted}><legend><b>{i+1}.</b> {q.prompt}</legend><div className="quiz-options">{q.options.map((option,j)=><label className={answers[i]===j?"quiz-option selected":"quiz-option"} key={j}><input type="radio" name={topic.name+"-"+q.id} checked={answers[i]===j} onChange={()=>{setAnswers(v=>({...v,[i]:j}));setSubmitted(false)}}/><span>{option}</span></label>)}</div>{submitted&&<p className={answers[i]===q.answer?"quiz-feedback correct":"quiz-feedback incorrect"}>{answers[i]===q.answer?"Correct. ":"Review this one. "}{q.explanation}</p>}</fieldset>)}
  <div className="quiz-actions">{!submitted?<button className="lesson-check" disabled={Object.keys(answers).length!==3} onClick={()=>setSubmitted(true)}>Submit assessment</button>:<><strong className="quiz-score" role="status">Your score: {score}/3 ({Math.round(score/3*100)}%)</strong><button className="lesson-check" onClick={()=>{setAnswers({});setSubmitted(false)}}>Try again</button></>}</div>
  <p className="hint">Answers remain in this page and are not sent to a server.</p>
 </section>;
}
