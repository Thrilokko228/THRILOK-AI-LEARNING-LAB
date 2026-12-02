import test from "node:test";
import assert from "node:assert/strict";
import {allTopics} from "../src/data.js";
import {buildTopicQuiz} from "../src/data/quizBank.js";
test("all curriculum topics have three distinct answerable quiz questions",()=>{for(const topic of allTopics){const qs=buildTopicQuiz(topic.name,topic.category);assert.equal(qs.length,3,topic.name);assert.equal(new Set(qs.map(q=>q.id)).size,3,topic.name);for(const q of qs){assert.ok(q.prompt.length>10,topic.name);assert.ok(q.options.length>=3,topic.name);assert.ok(q.answer>=0&&q.answer<q.options.length,topic.name);assert.ok(q.explanation.length>10,topic.name);assert.equal(new Set(q.options).size,q.options.length,topic.name)}}});
