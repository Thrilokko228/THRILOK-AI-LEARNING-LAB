import { getLesson } from "./lessonBlueprint.js";
import { pythonLessonExamples } from "./pythonLessonExamples.js";

export function buildTopicQuiz(topicName, category) {
 const lesson=getLesson(topicName,category), example=pythonLessonExamples[topicName];
 const first=lesson.steps[0], second=lesson.steps[1]||first, last=lesson.steps.at(-1);
 const steps=[...new Set([first,second,last])];
 while(steps.length<3) steps.push("Skip the data and ignore model assumptions.");
 const expected=example.output.split("\n")[0];
 const outputs=[...new Set([expected,"No output is produced.","The program raises an error."])];
 if(outputs.length<3) outputs.push("The program prints an empty result.");
 return [
  {id:"concept",prompt:lesson.quiz.q,options:lesson.quiz.options,answer:lesson.quiz.answer,explanation:lesson.quiz.explain},
  {id:"process",prompt:"Which action is the first step when learning "+topicName+"?",options:steps,answer:steps.indexOf(first),explanation:"Start with this step: "+first},
  {id:"code",prompt:"What is the first line printed by this topic\\u0027s Python demonstration?",options:outputs,answer:outputs.indexOf(expected),explanation:"The first output line is: "+expected+". "+example.note}
 ];
}
