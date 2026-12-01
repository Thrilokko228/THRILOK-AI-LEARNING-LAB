import React, { useMemo, useState } from "react";
import { agglomerativeClustering } from "../algorithms/hierarchicalClustering.js";

const points = [[1,1],[1.5,2],[2,1.2],[6,6],[6.5,7],[7,6.2]];
const colors = ["#58d5e5","#b49af5","#f3b477","#68d8ac","#f08fae","#8eb6ff"];
const code = `import math

points = [(1, 1), (1.5, 2), (2, 1.2),
          (6, 6), (6.5, 7), (7, 6.2)]

def distance(a, b):
    return math.sqrt(sum((x-y)**2 for x, y in zip(a, b)))

def cluster_distance(a, b, linkage):
    values = [distance(points[i], points[j]) for i in a for j in b]
    if linkage == "single":
        return min(values)
    if linkage == "complete":
        return max(values)
    return sum(values) / len(values)  # average

clusters = [[i] for i in range(len(points))]
while len(clusters) > 1:
    best = None
    for i in range(len(clusters)):
        for j in range(i + 1, len(clusters)):
            d = cluster_distance(clusters[i], clusters[j], "single")
            if best is None or d < best[0]:
                best = (d, i, j)
    d, i, j = best
    left, right = clusters[i], clusters[j]
    print("Merge", left, "+", right, "at", round(d, 3))
    merged = left + right
    clusters = [c for n, c in enumerate(clusters) if n not in (i, j)]
    clusters.append(merged)

print("Final cluster:", clusters[0])`;

export function HierarchicalDemo() {
  const [linkage, setLinkage] = useState("single");
  const [step, setStep] = useState(0);
  const result = useMemo(() => agglomerativeClustering(points, linkage), [linkage]);
  const visibleMerges = result.merges.slice(0, step);
  const clusters = useMemo(() => {
    let current = points.map((_, i) => [i]);
    visibleMerges.forEach(m => {
      const li = current.findIndex(c => c.length === m.left.length && c.every(v => m.left.includes(v)));
      const ri = current.findIndex(c => c.length === m.right.length && c.every(v => m.right.includes(v)));
      if (li >= 0 && ri >= 0) current = [...current.filter((_,i)=>i!==li&&i!==ri), m.merged];
    });
    return current;
  }, [visibleMerges]);
  const x = i => 55 + points[i][0] * 48, y = i => 215 - points[i][1] * 27;
  const groupColor = index => colors[index % colors.length];
  const maxHeight = Math.max(...result.merges.map(m=>m.distance), 1);
  const treeY = d => 210 - d / maxHeight * 160;
  const leaves = points.map((_,i)=>({x:45+i*72,y:230}));
  const nodes = points.map((_,i)=>({x:leaves[i].x,y:leaves[i].y, members:[i]}));
  const branches = [];
  result.merges.forEach((merge,index)=>{
    const left=nodes.find(n=>n.members.length===merge.left.length&&n.members.every(v=>merge.left.includes(v)));
    const right=nodes.find(n=>n.members.length===merge.right.length&&n.members.every(v=>merge.right.includes(v)));
    if(!left||!right)return;
    const yy=treeY(merge.distance), mid=(left.x+right.x)/2;
    branches.push({key:index,left,right,yy,mid,d:merge.distance});
    nodes.push({x:mid,y:yy,members:merge.merged});
  });
  return <div className="experiment">
    <p>Start with one cluster per point. Each step merges the two closest clusters according to the selected linkage rule.</p>
    <label>Linkage method<select value={linkage} onChange={e=>{setLinkage(e.target.value);setStep(0);}}><option value="single">Single — nearest pair</option><option value="complete">Complete — farthest pair</option><option value="average">Average — mean pair distance</option></select></label>
    <div className="metrics"><div><small>DATA POINTS</small><b>{points.length}</b></div><div><small>CLUSTERS NOW</small><b>{clusters.length}</b></div><div><small>MERGE STEPS</small><b>{step}/{result.merges.length}</b></div><div><small>LINKAGE</small><b>{linkage}</b></div></div>
    <h3>Data points and current groups</h3>
    <svg viewBox="0 0 500 250" className="plot" role="img" aria-label="Scatter plot showing the current hierarchical clusters">
      <line x1="30" y1="225" x2="480" y2="225"/><line x1="30" y1="15" x2="30" y2="225"/>
      {[0,2,4,6,8].map(n=><g key={n}><line className="grid" x1={55+n*48} y1="15" x2={55+n*48} y2="225"/><text x={55+n*48} y="243" textAnchor="middle">{n}</text></g>)}
      {points.map((p,i)=>{const cluster=clusters.findIndex(c=>c.includes(i));return <g key={i}><circle cx={x(i)} cy={y(i)} r="8" fill={groupColor(cluster)}/><text x={x(i)} y={y(i)-13} textAnchor="middle">{i+1}</text></g>;})}
    </svg>
    <h3>Dendrogram · merge height = linkage distance</h3>
    <svg viewBox="0 0 500 245" className="plot" role="img" aria-label="Dendrogram showing the sequence and distance of cluster merges">
      {[0,.25,.5,.75,1].map(v=><g key={v}><line className="grid" x1="28" y1={treeY(v*maxHeight)} x2="480" y2={treeY(v*maxHeight)}/><text x="24" y={treeY(v*maxHeight)+4} textAnchor="end">{(v*maxHeight).toFixed(1)}</text></g>)}
      {branches.map(b=><g key={b.key} opacity={b.key<step?1:.28}><path d={`M ${b.left.x} ${b.left.y} V ${b.yy} H ${b.right.x} V ${b.right.y}`} fill="none" stroke="#63d7e6" strokeWidth="2.2"/><text x={b.mid} y={b.yy-7} textAnchor="middle">{b.d.toFixed(2)}</text></g>)}
      {leaves.map((leaf,i)=><text key={i} x={leaf.x} y="242" textAnchor="middle">{i+1}</text>)}
    </svg>
    <div className="actions"><button onClick={()=>setStep(s=>Math.min(s+1,result.merges.length))} disabled={step===result.merges.length}>Merge next pair</button><button className="secondary" onClick={()=>setStep(result.merges.length)}>Complete tree</button><button className="secondary" onClick={()=>setStep(0)}>↺ Reset</button></div>
    {step>0&&<p className="hint">Latest merge: {result.merges[step-1].left.map(i=>i+1).join(",")} with {result.merges[step-1].right.map(i=>i+1).join(",")} at distance {result.merges[step-1].distance.toFixed(3)}.</p>}
    <p className="hint">Faded dendrogram branches are future merges. The vertical height records the distance at which two clusters join.</p>
  </div>;
}

function Concepts(){return <><div className="lesson-block"><h3>01 · Simple definition</h3><p>Hierarchical clustering is an unsupervised method that builds a hierarchy of nested groups. In agglomerative clustering, every point begins alone; the algorithm repeatedly merges the two closest clusters until only one remains or a chosen cluster count is reached.</p></div><div className="lesson-block"><h3>02 · Why it matters</h3><p>It helps discover nested structure without choosing the final number of clusters at the start. A dendrogram lets you inspect possible groupings at different distance thresholds.</p></div><div className="lesson-block"><h3>03 · Workflow</h3><div className="lr-diagram"><div><small>1 · START</small><b>Each point is a cluster</b></div><span>→</span><div><small>2 · MEASURE</small><b>Compare cluster distances</b></div><span>→</span><div><small>3 · MERGE</small><b>Join closest pair</b></div><span>→</span><div><small>4 · REPEAT</small><b>Build dendrogram</b></div></div><ol><li>Begin with n singleton clusters.</li><li>Calculate distances between all cluster pairs.</li><li>Use a linkage rule to define cluster-to-cluster distance.</li><li>Merge the closest pair and record its merge height.</li><li>Repeat until one cluster remains; cut the tree to select a grouping.</li></ol></div><div className="lesson-block"><h3>04 · Worked example</h3><p>For points A=(1,1), B=(1.5,2), and C=(2,1.2), the distance A–B is √(0.5²+1²) ≈ 1.118. Under single linkage, the distance between clusters {A,B} and {C} is the smaller of A–C and B–C, so it is min(1.020, 0.943) ≈ 0.943.</p></div><div className="lesson-block"><h3>05 · Agglomerative vs divisive</h3><p>Agglomerative is bottom-up: points merge into larger clusters. Divisive is top-down: a large group is repeatedly split. Agglomerative is more commonly taught and supported by standard libraries.</p></div></>}
function Mathematics(){return <><div className="lesson-block"><h3>1 · Euclidean distance</h3><div className="lesson-equation">d(x,y) = √Σⱼ (xⱼ − yⱼ)²</div><p>For (1,1) and (1.5,2): √((1−1.5)²+(1−2)²) = √(0.25+1) = √1.25 ≈ 1.118.</p></div><div className="lesson-block"><h3>2 · Linkage rules</h3><div className="lesson-equation">Single: min d(x,y) · Complete: max d(x,y) · Average: mean d(x,y)</div><p>For clusters A and B, compare every cross-cluster point pair. Single linkage uses the nearest pair; complete uses the farthest; average uses the arithmetic mean of all pairwise distances.</p></div><div className="lesson-block"><h3>3 · Choosing a cut</h3><div className="lesson-equation">k = number of branches below a horizontal cut</div><p>Cutting the dendrogram at a lower height generally produces more clusters. A large vertical gap between merge heights can suggest a useful cut, but it is not a guarantee of meaningful groups.</p></div><div className="lesson-block"><h3>4 · Complexity and cautions</h3><p>Naive implementations often require O(n³) time and O(n²) memory. Results depend on the distance metric, linkage choice, scaling and outliers. Once merged, standard agglomerative clustering does not undo a merge.</p></div></>}
function Practice(){const [answer,setAnswer]=useState("");const [checked,setChecked]=useState(false);return <><div className="lesson-block"><h3>Knowledge check</h3><p>Which linkage measures the minimum distance between any point in cluster A and any point in cluster B?</p><div className="lesson-choices">{["Complete","Single","Average"].map(v=><button key={v} className={answer===v?"selected":""} onClick={()=>{setAnswer(v);setChecked(false);}}>{v}</button>)}</div><button className="lesson-check" disabled={!answer} onClick={()=>setChecked(true)}>Check answer</button>{checked&&<p className={answer==="Single"?"quiz-correct":"quiz-incorrect"}>{answer==="Single"?"Correct!":"Not quite."} Single linkage takes the minimum cross-cluster point distance.</p>}</div><div className="lesson-block"><h3>Hands-on exercise</h3><p>Open Visualize, compare single, complete and average linkage, and record the first two merge distances. Explain why the merge order changes.</p></div><div className="lesson-block"><h3>Interview questions</h3><ol><li>What is a dendrogram?</li><li>Compare single, complete and average linkage.</li><li>How do you choose the number of clusters from a dendrogram?</li><li>What is the difference between agglomerative and divisive clustering?</li><li>Why can hierarchical clustering be expensive for large datasets?</li></ol></div></>}
export default function HierarchicalClusteringLesson({tab}){return <section className="lesson-panel"><div className="lesson-panel-heading"><div><span className="eyebrow">COMPLETE LESSON · UNSUPERVISED LEARNING</span><h2>Hierarchical Clustering</h2></div><span className="lesson-state seed">DETAILED LESSON</span></div>{tab==="Concepts"?<Concepts/>:tab==="Mathematics"?<Mathematics/>:tab==="Python Code"?<><div className="lesson-block"><h3>Python from scratch · single linkage</h3><pre>{code}</pre><p>Uses Python's math module only. Change the linkage string to complete or average and implement the corresponding aggregation if experimenting.</p></div></>:<Practice/>}</section>}
