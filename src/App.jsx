import React,{useEffect,useMemo,useState} from "react";
import { readProgress, toggleProgress, getProgressSummary } from "./utils/progress.js";
import {tracks,allTopics,descriptions,pythonExamples} from "./data";
import {gradientStep} from "./algorithms/linearRegression.js";
import {kMeans, assignClusters, updateCentroids} from "./algorithms/kmeans.js";
import LessonPanel from "./components/LessonPanel.jsx";
import VisualExplanation from "./components/VisualExplanation.jsx";
import QuizAssessment from "./components/QuizAssessment.jsx";
import MathWalkthrough from "./components/MathWalkthrough.jsx";
import LinearRegressionLesson from "./components/LinearRegressionLesson.jsx";
import LogisticRegressionLesson from "./components/LogisticRegressionLesson.jsx";
import KMeansLesson from "./components/KMeansLesson.jsx";
import HierarchicalClusteringLesson from "./components/HierarchicalClusteringLesson.jsx";
import DBSCANLesson, { DBSCANDemo } from "./components/DBSCANLesson.jsx";
import PCALesson, { PCADemo } from "./components/PCALesson.jsx";
import TSNELesson, { TSNEDemo } from "./components/TSNELesson.jsx";
import IsolationForestLesson, { IsolationForestDemo } from "./components/IsolationForestLesson.jsx";
import PerceptronLesson, { PerceptronDemo } from "./components/PerceptronLesson.jsx";
import ActivationLesson, { ActivationDemo } from "./components/ActivationLesson.jsx";
import BackpropagationLesson, { BackpropDemo } from "./components/BackpropagationLesson.jsx";
import CNNLesson, { CNNDemo } from "./components/CNNLesson.jsx";
import RNNLesson, { RNNDemo } from "./components/RNNLesson.jsx";
import LSTMLesson, { LSTMDemo } from "./components/LSTMLesson.jsx";
import GRULesson, { GRUDemo } from "./components/GRULesson.jsx";
import AutoencoderLesson, { AutoencoderDemo } from "./components/AutoencoderLesson.jsx";
import VAELesson, { VAEDemo } from "./components/VAELesson.jsx";
import GANLesson, { GANDemo } from "./components/GANLesson.jsx";
import DiffusionLesson, { DiffusionDemo } from "./components/DiffusionLesson.jsx";
import NLPLesson, { NLPDemo, isNLPTopic } from "./components/NLPLesson.jsx";
import RLLesson, { RLDemo, isRLTopic } from "./components/RLLesson.jsx";
import AppliedLesson, { AppliedDemo, isAppliedTopic } from "./components/AppliedLesson.jsx";
import AdvancedMLLesson, { AdvancedMLDemo, isAdvancedMLTopic } from "./components/AdvancedMLLesson.jsx";
import GenAILesson, { GenAIDemo, isGenAITopic } from "./components/GenAILesson.jsx";
import GradientDescentLesson from "./components/GradientDescentLesson.jsx";
import ANNLesson, { ANNDemo } from "./components/ANNLesson.jsx";
import { HierarchicalDemo } from "./components/HierarchicalClusteringLesson.jsx";
import { sigmoid, classifyProbability } from "./algorithms/logisticRegression.js";
const Icon=({children})=><span className="icon">{children}</span>;
function Regression(){const [w,W]=useState(.4),[b,B]=useState(.5),[rate,R]=useState(.035),[steps,S]=useState(0);const pts=[[1.1,2.2],[1.8,2.9],[2.4,3.1],[3.2,4.4],[3.8,4.1],[4.6,5.3],[5.1,5],[6,6.4]];const loss=pts.reduce((a,[x,y])=>a+(y-w*x-b)**2,0)/pts.length;function step(){const next=gradientStep(pts.map(([x,y])=>({x,y})),w,b,rate);W(next.slope);B(next.intercept);S(steps+1)}return <div className="experiment"><div className="metrics"><div><small>MSE LOSS</small><b>{loss.toFixed(4)}</b></div><div><small>SLOPE</small><b>{w.toFixed(3)}</b></div><div><small>INTERCEPT</small><b>{b.toFixed(3)}</b></div><div><small>UPDATES</small><b>{steps}</b></div></div><svg viewBox="0 0 500 260" className="plot"><line x1="35" y1="220" x2="475" y2="220"/><line x1="35" y1="20" x2="35" y2="220"/>{[0,1,2,3,4,5,6,7].map(x=><g key={x}><line className="grid" x1={35+x*62} y1="20" x2={35+x*62} y2="220"/><text x={35+x*62} y="240" textAnchor="middle">{x}</text></g>)}{[0,2,4,6,8].map(y=><g key={y}><line className="grid" x1="35" y1={220-y*24} x2="475" y2={220-y*24}/><text x="22" y={224-y*24}>{y}</text></g>)}<line className="fit" x1="35" y1={220-b*24} x2="475" y2={220-(w*7+b)*24}/>{pts.map(([x,y],i)=><circle key={i} cx={35+x*62} cy={220-y*24} r="5" className="point"/>)}</svg><label>Learning rate <b>{rate.toFixed(3)}</b><input type="range" min=".001" max=".12" step=".001" value={rate} onChange={e=>R(+e.target.value)}/></label><div className="actions"><button onClick={step}>↗ One gradient step</button><button className="secondary" onClick={()=>{W(.4);B(.5);S(0)}}>↺ Reset</button></div><p className="hint">Each step computes the derivatives of mean squared error and updates the slope and intercept.</p></div>}
function KMeans(){const points=[[1,2],[1,3],[2,2],[2,3],[3,2],[8,8],[9,8],[8,9],[9,9],[7,8]];const colors=["#53d9e8","#a78bfa","#f3ad75","#65d6ae"];const [k,K]=useState(2);const [centroids,C]=useState(points.slice(0,2));const [labels,L]=useState(null);const [phase,P]=useState("assign");const [iteration,I]=useState(0);const sx=x=>35+x*43,sy=y=>205-y*19;function reset(nextK=k){K(nextK);C(points.slice(0,nextK).map(point=>[...point]));L(null);P("assign");I(0)}function nextStep(){if(phase==="assign"){L(assignClusters(points,centroids));P("update");return}const updated=updateCentroids(points,labels,centroids);const moved=updated.some((center,index)=>center.some((value,dimension)=>Math.abs(value-centroids[index][dimension])>1e-9));C(updated);I(iteration+1);P(moved?"assign":"done")}function runAll(){const result=kMeans(points,k,100);C(result.centroids);L(result.labels);I(iteration+1);P("done")}return <div className="experiment"><p>Watch the real K-Means algorithm work in stages. Assign points to the nearest centroid, then move each centroid to its cluster mean.</p><div className="metrics"><div><small>CLUSTERS (K)</small><b>{k}</b></div><div><small>DATA POINTS</small><b>{points.length}</b></div><div><small>ITERATIONS</small><b>{iteration}</b></div><div><small>STAGE</small><b>{phase==="assign"?"Assign":phase==="update"?"Update":"Converged"}</b></div></div><label>Number of clusters (K): <b>{k}</b><input type="range" min="2" max="4" step="1" value={k} onChange={e=>reset(Number(e.target.value))}/></label><svg viewBox="0 0 500 250" className="plot"><line x1="30" y1="215" x2="475" y2="215"/><line x1="30" y1="15" x2="30" y2="215"/>{[0,2,4,6,8,10].map(n=><g key={n}><line className="grid" x1={sx(n)} y1="15" x2={sx(n)} y2="215"/><text x={sx(n)} y="235" textAnchor="middle">{n}</text><line className="grid" x1="30" y1={sy(n)} x2="475" y2={sy(n)}/></g>)}{labels&&points.map((point,index)=><line key={"link"+index} x1={sx(point[0])} y1={sy(point[1])} x2={sx(centroids[labels[index]][0])} y2={sy(centroids[labels[index]][1])} stroke={colors[labels[index]]} strokeOpacity=".45" strokeDasharray="3 4"/>)}{points.map((point,index)=><circle key={index} cx={sx(point[0])} cy={sy(point[1])} r="6" fill={labels?colors[labels[index]]:"#8b9bb0"} stroke="#d8e8f5" strokeWidth="1"/>)}{centroids.map((point,index)=><g key={"center"+index}><circle cx={sx(point[0])} cy={sy(point[1])} r="11" fill="none" stroke={colors[index]} strokeWidth="3"/><path d={`M ${sx(point[0])-6} ${sy(point[1])-6} L ${sx(point[0])+6} ${sy(point[1])+6} M ${sx(point[0])+6} ${sy(point[1])-6} L ${sx(point[0])-6} ${sy(point[1])+6}`} stroke={colors[index]} strokeWidth="2.5"/></g>)}</svg><div className="actions"><button onClick={nextStep} disabled={phase==="done"}>{phase==="assign"?"① Assign points":phase==="update"?"② Update centroids":"✓ Converged"}</button><button className="secondary" onClick={runAll}>Run to convergence</button><button className="secondary" onClick={()=>reset()}>↺ Reset</button></div><div className="cluster-legend">{centroids.map((center,index)=><span key={index}><i style={{background:colors[index]}}/> Cluster {index+1}: centroid ({center[0].toFixed(2)}, {center[1].toFixed(2)})</span>)}</div><p className="hint">{labels===null?"Initial centroids are shown as crosshairs. Press Assign points to calculate nearest-centroid membership.":phase==="update"?"Points are assigned. Press Update centroids to calculate the mean position of each cluster.":phase==="done"?"The centroids no longer move: the algorithm has converged for this initialization.":"Centroids have moved. Continue with another assignment step."} Gray points have not yet been assigned. Colored points show their current cluster.</p></div>}
function Attention(){const words=["The","cat","sat","down"],[selected,Select]=useState(1),weights=[[.12,.62,.18,.08],[.18,.16,.56,.10],[.12,.28,.14,.46],[.22,.12,.48,.18]];return <div className="experiment"><p>Select a token to inspect its illustrative attention distribution.</p><div className="tokens">{words.map((w,i)=><button className={selected===i?"active":""} key={w} onClick={()=>Select(i)}>{w}</button>)}</div>{words.map((w,i)=><div className="weight" key={w}><span>{w}</span><div><i style={{width:weights[selected][i]*100+"%"}}/></div><b>{Math.round(weights[selected][i]*100)}%</b></div>)}<p className="hint">Illustrative weights for teaching; real attention weights are calculated from learned query and key vectors.</p></div>}
function Neuron(){const [x,X]=useState(.65),[bias,B]=useState(.2);const z=x*1.8+bias,y=1/(1+Math.exp(-z));return <div className="experiment"><div className="neuron"><span>Input<br/><b>{x.toFixed(2)}</b></span><strong>× 1.8 + {bias.toFixed(2)}</strong><span>σ(z)<br/><b>{y.toFixed(3)}</b></span></div><label>Input value<input type="range" min="-2" max="2" step=".05" value={x} onChange={e=>X(+e.target.value)}/></label><label>Bias<input type="range" min="-2" max="2" step=".05" value={bias} onChange={e=>B(+e.target.value)}/></label><p className="formula">z = wx + b &nbsp; · &nbsp; σ(z) = 1 / (1 + e⁻ᶻ)</p></div>}
function LogisticDemo(){const [x,X]=useState(3),[weight,W]=useState(1.1),[bias,B]=useState(-3.5),[threshold,T]=useState(.5);const probability=sigmoid(weight*x+bias),prediction=classifyProbability(probability,threshold);return <div className="experiment"><p>Change the input, model weight, bias and decision threshold. Watch the probability and predicted class update live.</p><div className="metrics"><div><small>LINEAR SCORE</small><b>{(weight*x+bias).toFixed(3)}</b></div><div><small>POSITIVE PROBABILITY</small><b>{(probability*100).toFixed(1)}%</b></div><div><small>THRESHOLD</small><b>{(threshold*100).toFixed(0)}%</b></div><div><small>PREDICTED CLASS</small><b>{prediction}</b></div></div><div className="weight"><span>Probability</span><div><i style={{width:(probability*100)+"%"}}/></div><b>{probability.toFixed(3)}</b></div><label>Input feature (x): <b>{x.toFixed(1)}</b><input type="range" min="0" max="6" step=".1" value={x} onChange={e=>X(+e.target.value)}/></label><label>Weight (w): <b>{weight.toFixed(2)}</b><input type="range" min="-3" max="3" step=".05" value={weight} onChange={e=>W(+e.target.value)}/></label><label>Bias (b): <b>{bias.toFixed(2)}</b><input type="range" min="-8" max="8" step=".1" value={bias} onChange={e=>B(+e.target.value)}/></label><label>Decision threshold: <b>{threshold.toFixed(2)}</b><input type="range" min=".05" max=".95" step=".05" value={threshold} onChange={e=>T(+e.target.value)}/></label><p className="hint">The sigmoid probability depends on the score z = wx + b. Changing only the threshold changes the class decision, not the probability. This is a teaching simulation, not a trained model.</p></div>}
function App() {
  const [category, setCategory] = useState("All topics");
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState(null);
  const [tab, setTab] = useState("Visualize");
  const [completedTopics, setCompletedTopics] = useState(() => readProgress());
  const progress = getProgressSummary(completedTopics, allTopics.length);

  useEffect(() => {
    try { window.localStorage.setItem("thrilok-ai-learning-lab-progress", JSON.stringify(completedTopics)); } catch { /* Progress remains available for this session if storage is blocked. */ }
  }, [completedTopics]);

  function markTopicComplete(name) {
    setCompletedTopics((current) => toggleProgress(current, name));
  }

  const visible = useMemo(
    () => allTopics.filter((item) =>
      (category === "All topics" || item.category === category) &&
      item.name.toLowerCase().includes(query.toLowerCase())
    ),
    [category, query]
  );

  function openTopic(item) {
    setTopic(item);
    setTab("Visualize");
    window.scrollTo(0, 0);
  }

  const visualization = topic && (
    <>
      <VisualExplanation topic={topic} />
      <h2>Interactive playground</h2>
      {topic.name === "Linear Regression" || topic.name === "Gradient Descent"
        ? <Regression />
        : topic.name === "Logistic Regression"
          ? <LogisticDemo />
        : topic.name === "K-Means Clustering"
          ? <KMeans />
          : topic.name === "Hierarchical Clustering"
            ? <HierarchicalDemo />
          : topic.name === "DBSCAN"
            ? <DBSCANDemo />
          : topic.name === "PCA"
            ? <PCADemo />
          : topic.name === "t-SNE"
            ? <TSNEDemo />
          : topic.name === "Isolation Forest"
            ? <IsolationForestDemo />
          : topic.name === "Perceptrons"
            ? <PerceptronDemo />
          : topic.name === "Activation Functions"
            ? <ActivationDemo />
          : topic.name === "Backpropagation"
            ? <BackpropDemo />
          : topic.name === "Artificial Neural Networks"
            ? <ANNDemo />
          : topic.name === "Convolutional Neural Networks"
            ? <CNNDemo />
          : topic.name === "Recurrent Neural Networks"
            ? <RNNDemo />
          : topic.name === "LSTM Networks"
            ? <LSTMDemo />
          : topic.name === "GRU Networks"
            ? <GRUDemo />
          : topic.name === "Autoencoders"
            ? <AutoencoderDemo />
          : topic.name === "Variational Autoencoders"
            ? <VAEDemo />
          : topic.name === "Generative Adversarial Networks"
            ? <GANDemo />
          : topic.name === "Diffusion Models"
            ? <DiffusionDemo />
          : isNLPTopic(topic.name)
            ? <NLPDemo topic={topic.name} />
          : isRLTopic(topic.name)
            ? <RLDemo topic={topic.name} />
          : isAppliedTopic(topic.name)
            ? <AppliedDemo topic={topic.name} />
          : isAdvancedMLTopic(topic.name)
            ? <AdvancedMLDemo topic={topic.name} />
          : isGenAITopic(topic.name)
            ? <GenAIDemo topic={topic.name} />
          : topic.name === "Self-Attention" || topic.name === "Attention Mechanism"
            ? <Attention />
            : topic.name === "Artificial Neural Networks" || topic.name === "Perceptrons" || topic.name === "Activation Functions"
              ? <Neuron />
              : (
                <div className="placeholder">
                  <span>✧</span>
                  <h3>Visualization module planned</h3>
                  <p>This topic is in the curriculum. Its dedicated interactive simulation, worked example and validation tests will be added as the lab expands.</p>
                </div>
              )}
    </>
  );

  const topicPage = topic ? (
    <>
      <button className="back" onClick={() => setTopic(null)}>← Back to curriculum</button>
      <section className="topic-hero">
        <span className="eyebrow">{topic.category.toUpperCase()}</span>
        <h1>{topic.name}</h1>
        <p>{descriptions[topic.name] || "Explore the intuition, mathematical foundations, implementation patterns and practical uses of this topic."}</p>
      </section>
      <div className="topic-progress-row"><span>{completedTopics.includes(topic.name) ? "✓ Lesson completed" : "Track your learning"}</span><button className="lesson-check" onClick={() => markTopicComplete(topic.name)}>{completedTopics.includes(topic.name) ? "Mark as in progress" : "Mark lesson complete"}</button></div>
      <nav className="tabs" aria-label="Lesson sections">
        {["Visualize", "Concepts", "Mathematics", "Python Code", "Practice"].map((name) => (
          <button className={tab === name ? "tab-active" : ""} onClick={() => setTab(name)} key={name}>{name}</button>
        ))}
      </nav>
      {tab === "Concepts" && <VisualExplanation topic={topic} />}
      {tab === "Visualize" ? visualization : topic.name === "Linear Regression" ? <LinearRegressionLesson tab={tab} /> : topic.name === "Logistic Regression" ? <LogisticRegressionLesson tab={tab} /> : topic.name === "K-Means Clustering" ? <KMeansLesson tab={tab} /> : topic.name === "Hierarchical Clustering" ? <HierarchicalClusteringLesson tab={tab} /> : topic.name === "DBSCAN" ? <DBSCANLesson tab={tab} /> : topic.name === "PCA" ? <PCALesson tab={tab} /> : topic.name === "t-SNE" ? <TSNELesson tab={tab} /> : topic.name === "Isolation Forest" ? <IsolationForestLesson tab={tab} /> : topic.name === "Perceptrons" ? <PerceptronLesson tab={tab} /> : topic.name === "Activation Functions" ? <ActivationLesson tab={tab} /> : topic.name === "Backpropagation" ? <BackpropagationLesson tab={tab} /> : topic.name === "Convolutional Neural Networks" ? <CNNLesson tab={tab} /> : topic.name === "Recurrent Neural Networks" ? <RNNLesson tab={tab} /> : topic.name === "LSTM Networks" ? <LSTMLesson tab={tab} /> : topic.name === "GRU Networks" ? <GRULesson tab={tab} /> : topic.name === "Autoencoders" ? <AutoencoderLesson tab={tab} /> : topic.name === "Variational Autoencoders" ? <VAELesson tab={tab} /> : topic.name === "Generative Adversarial Networks" ? <GANLesson tab={tab} /> : topic.name === "Diffusion Models" ? <DiffusionLesson tab={tab} /> : isNLPTopic(topic.name) ? <NLPLesson topic={topic} tab={tab} /> : isRLTopic(topic.name) ? <RLLesson topic={topic} tab={tab} /> : isAppliedTopic(topic.name) ? <AppliedLesson topic={topic} tab={tab} /> : isAdvancedMLTopic(topic.name) ? <AdvancedMLLesson topic={topic} tab={tab} /> : isGenAITopic(topic.name) ? <GenAILesson topic={topic} tab={tab} /> : topic.name === "Gradient Descent" ? <GradientDescentLesson tab={tab} /> : topic.name === "Artificial Neural Networks" ? <ANNLesson tab={tab} /> : <LessonPanel topic={topic} tab={tab} />}
      {tab === "Practice" && <QuizAssessment topic={topic} />}
      {tab === "Mathematics" && <MathWalkthrough topic={topic} />}
    </>
  ) : (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">YOUR INTERACTIVE AI CLASSROOM</span>
          <h1>Understand AI.<br /><em>One experiment at a time.</em></h1>
          <p>Learn machine learning, deep learning, transformers and modern AI through visual experiments, clear mathematics and practical Python.</p>
          <button onClick={() => document.getElementById("curriculum").scrollIntoView({ behavior: "smooth" })}>Explore the curriculum ↓</button>
        </div>
        <div className="orb"><div>AI</div><i /><i /><i /></div>
      </section>
      <div className="stats">
        <div><b>{allTopics.length}</b><small>LEARNING TOPICS</small></div>
        <div><b>6</b><small>LEARNING PATHS</small></div>
        <div><b>53</b><small>TOPIC WORKSPACES</small></div>
        <div><b>{progress.percent}%</b><small>CURRICULUM COMPLETED</small></div>
      </div>
      <section className="progress-overview" aria-label="Learning progress"><div className="progress-overview-head"><b>Your learning progress</b><span>{progress.completed} / {allTopics.length} topics</span></div><div className="progress-track" role="progressbar" aria-valuenow={progress.completed} aria-valuemin="0" aria-valuemax={allTopics.length} aria-label="Completed curriculum topics"><i style={{width: progress.percent + "%"}} /></div><p>Completed lessons are saved in this browser. You can mark a lesson complete or return it to in progress at any time.</p></section>
      <section id="curriculum">
        <div className="section-head">
          <div><span className="eyebrow">THE CURRICULUM</span><h2>Choose your next concept</h2><p>Start anywhere. Build understanding step by step.</p></div>
          <input className="search" aria-label="Search curriculum topics" placeholder="⌕  Search topics..." value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <div className="filters" role="group" aria-label="Filter topics by learning path">
          <button className={category === "All topics" ? "filter-active" : ""} onClick={() => setCategory("All topics")}>All topics</button>
          {tracks.map((track) => (
            <button className={category === track.name ? "filter-active" : ""} key={track.name} onClick={() => setCategory(track.name)}>{track.name}</button>
          ))}
        </div>
        <div className="topic-grid">
          {visible.map((item, index) => (
            <button className="topic-card" key={item.name} onClick={() => openTopic(item)}>
              <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="card-category">{item.category}</span>
              <h3>{item.name}</h3>
              <p>{descriptions[item.name] || "Explore the concept, mathematics, algorithms and practical applications."}</p>
              <span className="card-link">{completedTopics.includes(item.name) ? "✓ Completed · Review lesson ↗" : "Open lesson ↗"}</span>
            </button>
          ))}
        </div>
        {visible.length === 0 && <p className="empty">No topics match that search.</p>}
      </section>
    </>
  );

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header>
        <button className="brand" onClick={() => setTopic(null)}>
          <span className="brand-logo">✳</span>
          <span><b>THRILOK</b><small>AI LEARNING LAB</small></span>
        </button>
        <span className="status"><i /> INTERACTIVE LEARNING ENVIRONMENT</span>
        <a href="https://github.com/Thrilokko228/THRILOK-AI-LEARNING-LAB" target="_blank" rel="noreferrer">GitHub ↗</a>
      </header>
      <aside>
        <p className="side-title">LEARNING PATHS</p>
        <button className={category === "All topics" ? "chosen" : ""} onClick={() => { setCategory("All topics"); setTopic(null); }}>⌂ &nbsp; All topics <small>{allTopics.length}</small></button>
        {tracks.map((track) => (
          <button key={track.name} className={category === track.name ? "chosen" : ""} onClick={() => { setCategory(track.name); setTopic(null); }}>
            <span>{track.icon}</span> {track.name}<small>{track.topics.length}</small>
          </button>
        ))}
        <div className="side-note"><b>Understand the concept</b><p>See the core idea, follow its visual steps, then test it in the interactive playground.</p></div>
      </aside>
      <main id="main-content" tabIndex={-1}>
        {topicPage}
        <footer>THRILOK AI LEARNING LAB <span>Built for curious minds · Learn by understanding</span></footer>
      </main>
    </>
  );
}
export default App;
