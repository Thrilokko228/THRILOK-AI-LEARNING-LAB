import React, { useState } from "react";

const pythonCode = `# K-Means clustering from scratch (2D points, built-in Python only)
points = [(1, 2), (1, 3), (2, 2), (2, 3), (3, 2),
          (8, 8), (9, 8), (8, 9), (9, 9), (7, 8)]
k = 2
centroids = [points[0], points[5]]

def squared_distance(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b))

for iteration in range(20):
    # Assignment step: attach each point to its nearest centroid.
    labels = []
    for point in points:
        distances = [squared_distance(point, center)
                     for center in centroids]
        labels.append(distances.index(min(distances)))

    # Update step: move each centroid to its cluster mean.
    new_centroids = []
    for cluster_id in range(k):
        members = [point for point, label in zip(points, labels)
                   if label == cluster_id]
        if members:
            mean_x = sum(point[0] for point in members) / len(members)
            mean_y = sum(point[1] for point in members) / len(members)
            new_centroids.append((mean_x, mean_y))
        else:
            new_centroids.append(centroids[cluster_id])

    if new_centroids == centroids:
        break
    centroids = new_centroids

print("Cluster labels:", labels)
print("Centroids:", centroids)
print("Iterations:", iteration + 1)`;

const samplePoints = [[1,2],[1,3],[2,2],[2,3],[3,2],[8,8],[9,8],[8,9],[9,9],[7,8]];
const sampleCentroids = [[1,2],[8,8]];

function ClusterDiagram() {
  return <div className="lr-diagram" role="img" aria-label="Choose K centroids, assign each point to its nearest centroid, calculate cluster means, and repeat until stable">
    <div><small>1 · INITIALIZE</small><b>Choose K centroids</b></div><span>→</span>
    <div><small>2 · ASSIGN</small><b>Nearest centroid</b></div><span>→</span>
    <div><small>3 · UPDATE</small><b>Calculate each mean</b></div><span>→</span>
    <div><small>4 · REPEAT</small><b>Until assignments stop</b></div>
  </div>;
}

function Mathematics() {
  return <>
    <div className="lesson-block"><h3>1 · What does K mean?</h3><p>K is the number of clusters you ask the algorithm to find. If K = 2, the algorithm attempts to divide the data into two groups. K is chosen before the algorithm runs; basic K-Means does not automatically discover the best K.</p></div>
    <div className="lesson-block"><h3>2 · Euclidean distance</h3><div className="lesson-equation">d(x, μ) = √Σⱼ (xⱼ − μⱼ)²</div><p>Example: distance between A = (1, 2) and B = (4, 6).</p><ol><li>Difference in x: 4 − 1 = 3.</li><li>Difference in y: 6 − 2 = 4.</li><li>Square and add: 3² + 4² = 9 + 16 = 25.</li><li>Square root: √25 = <b>5</b>.</li></ol></div>
    <div className="lesson-block"><h3>3 · Assignment step</h3><p>For each point, calculate its distance to every centroid and assign it to the closest one. Example: point (2, 2) is closer to centroid (1, 2) than to centroid (8, 8), so it joins cluster 1.</p></div>
    <div className="lesson-block"><h3>4 · Centroid update</h3><div className="lesson-equation">μₖ = (1 / |Cₖ|) Σₓ∈Cₖ x</div><p>Suppose a cluster contains (1, 2), (1, 4) and (4, 3).</p><ol><li>Mean x = (1 + 1 + 4) ÷ 3 = 2.</li><li>Mean y = (2 + 4 + 3) ÷ 3 = 3.</li><li>New centroid = <b>(2, 3)</b>.</li></ol></div>
    <div className="lesson-block"><h3>5 · Objective: within-cluster sum of squares</h3><div className="lesson-equation">J = Σₖ₌₁ᴷ Σₓ∈Cₖ ||x − μₖ||²</div><p>K-Means alternates assignment and centroid updates to reduce this objective. It can converge to a local minimum, so different initial centroids can produce different results.</p></div>
    <div className="lesson-block"><h3>6 · Important limitations</h3><ul><li>You must choose K in advance; the elbow method or silhouette score can help compare candidate values.</li><li>Distance-based clustering is sensitive to feature scales, so standardize features when appropriate.</li><li>Outliers can pull the mean centroid away from the dense group.</li><li>K-Means works best for compact, roughly spherical clusters and may struggle with irregular shapes or very different cluster densities.</li><li>Initialization matters; k-means++ is a common improvement over arbitrary starting centroids.</li></ul></div>
  </>;
}

function Practice() {
  const [choice, setChoice] = useState("");
  const [checked, setChecked] = useState(false);
  return <>
    <div className="lesson-block"><h3>Knowledge check</h3><p>A cluster contains points (2, 4) and (4, 8). What is its updated centroid?</p><div className="lesson-choices">{["(2, 6)", "(3, 6)", "(6, 12)"].map(value => <button key={value} className={choice === value ? "selected" : ""} onClick={() => {setChoice(value);setChecked(false);}}>{value}</button>)}</div><button className="lesson-check" disabled={!choice} onClick={() => setChecked(true)}>Check answer</button>{checked && <p className={choice === "(3, 6)" ? "quiz-correct" : "quiz-incorrect"}>{choice === "(3, 6)" ? "Correct! " : "Not quite. "}Average x = (2 + 4) / 2 = 3 and average y = (4 + 8) / 2 = 6.</p>}</div>
    <div className="lesson-block"><h3>Hands-on exercise</h3><p>Open Visualize. Start with K = 2. Perform one assignment step and one centroid update. Repeat until the centroids stop moving. Then try K = 3 and compare the result.</p></div>
    <div className="lesson-block"><h3>Real-world challenge</h3><p>A retailer wants to group customers using annual spending and number of visits. Explain why the two features may need scaling, how you might select K, and why a cluster is not automatically a meaningful customer segment.</p></div>
    <div className="lesson-block"><h3>Interview questions</h3><ol><li>Explain the assignment and update steps.</li><li>Why is feature scaling important for K-Means?</li><li>What is within-cluster sum of squares?</li><li>What happens if a cluster becomes empty?</li><li>Compare K-Means with DBSCAN.</li></ol></div>
  </>;
}

export default function KMeansLesson({ tab }) {
  return <section className="lesson-panel">
    <div className="lesson-panel-heading"><div><span className="eyebrow">COMPLETE LESSON · UNSUPERVISED LEARNING</span><h2>K-Means Clustering</h2></div><span className="lesson-state seed">DETAILED LESSON</span></div>
    {tab === "Concepts" && <>
      <div className="lesson-block"><h3>01 · Simple definition</h3><p>K-Means is an unsupervised machine-learning algorithm that groups data points into K clusters. It assigns each point to its nearest centroid, then moves each centroid to the mean of its assigned points. It repeats these two steps until the groups stop changing or an iteration limit is reached.</p></div>
      <div className="lesson-block"><h3>02 · Why it matters</h3><p>It helps explore data when class labels are not available. Example uses include customer segmentation, grouping similar documents, image compression and exploratory analysis.</p></div>
      <div className="lesson-block"><h3>03 · Labelled algorithm diagram</h3><ClusterDiagram/><p className="hint">A centroid is the arithmetic mean position of all points currently assigned to that cluster.</p></div>
      <div className="lesson-block"><h3>04 · Step-by-step workflow</h3><ol><li>Choose the number of clusters K.</li><li>Initialize K centroid positions.</li><li>Calculate each point's distance to every centroid.</li><li>Assign each point to its nearest centroid.</li><li>Calculate the mean of the points in each cluster and move the centroid.</li><li>Repeat assignment and update until stable or the iteration limit is reached.</li></ol></div>
      <div className="lesson-block"><h3>05 · Worked real-world example</h3><p>Imagine a shop has customer data with annual spending and number of visits. K-Means might group customers into three patterns: frequent low spenders, occasional high spenders, and frequent high spenders. These are patterns in the selected numeric features, not labels or explanations of customer behavior. A human should inspect whether the groups are useful.</p></div>
    </>}
    {tab === "Mathematics" && <Mathematics />}
    {tab === "Python Code" && <><div className="lesson-block"><h3>From-scratch Python implementation</h3><p>This small example uses tuples, lists and loops only—no NumPy or scikit-learn required.</p><pre>{pythonCode}</pre><p><b>Expected output:</b> two groups should form, with centroids close to (2, 2.4) and (8.2, 8.4). Exact labels may be swapped because cluster IDs are arbitrary.</p></div><div className="lesson-block"><h3>Understand the code</h3><ol><li>Points store the two-dimensional observations.</li><li>The distance function compares a point with a centroid.</li><li>The assignment loop chooses the nearest centroid index.</li><li>The update loop averages x and y separately for each cluster.</li><li>The loop stops when the centroid positions no longer change.</li></ol></div></>}
    {tab === "Practice" && <Practice />}
  </section>;
}
