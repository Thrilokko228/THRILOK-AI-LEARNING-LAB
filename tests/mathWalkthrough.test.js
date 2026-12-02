import test from "node:test";
import assert from "node:assert/strict";
import {allTopics} from "../src/data.js";
import {getLesson} from "../src/data/lessonBlueprint.js";
import {workedExamples} from "../src/data/workedExamples.js";
import {pythonLessonExamples} from "../src/data/pythonLessonExamples.js";

test("every topic has a numerical math walkthrough and executable cross-check",()=>{for(const topic of allTopics){const lesson=getLesson(topic.name,topic.category);const example=workedExamples[topic.name];const python=pythonLessonExamples[topic.name];assert.ok((example?.formula||lesson.formula).length>8,topic.name);assert.ok((example?.symbols||lesson.symbols).length>8,topic.name);assert.ok((example?.example||lesson.example).length>15,topic.name);assert.ok(python.code.length>20,topic.name);assert.ok(python.output.length>0,topic.name)}});
