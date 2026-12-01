// Agglomerative hierarchical clustering with single, complete and average linkage.
export function euclideanDistance(a, b) {
  if (a.length !== b.length) throw new Error("Points must have equal dimensions.");
  return Math.sqrt(a.reduce((sum, value, i) => sum + (value - b[i]) ** 2, 0));
}
export function clusterDistance(a, b, points, linkage = "single") {
  if (!["single", "complete", "average"].includes(linkage)) throw new Error("Unknown linkage method.");
  const distances = [];
  for (const i of a) for (const j of b) distances.push(euclideanDistance(points[i], points[j]));
  if (linkage === "single") return Math.min(...distances);
  if (linkage === "complete") return Math.max(...distances);
  return distances.reduce((sum, value) => sum + value, 0) / distances.length;
}
export function agglomerativeClustering(points, linkage = "single") {
  if (!["single", "complete", "average"].includes(linkage)) throw new Error("Linkage must be single, complete or average.");
  if (!Array.isArray(points) || points.length < 2) throw new Error("Provide at least two points.");
  const dimensions = points[0].length;
  if (!dimensions || points.some(point => point.length !== dimensions || point.some(v => !Number.isFinite(v)))) throw new Error("Points must have equal dimensions and finite values.");
  if (!["single", "complete", "average"].includes(linkage)) throw new Error("Linkage must be single, complete or average.");
  let clusters = points.map((_, index) => [index]);
  const merges = [];
  while (clusters.length > 1) {
    let bestI = 0, bestJ = 1;
    let bestDistance = clusterDistance(clusters[0], clusters[1], points, linkage);
    for (let i = 0; i < clusters.length; i++) for (let j = i + 1; j < clusters.length; j++) {
      const distance = clusterDistance(clusters[i], clusters[j], points, linkage);
      if (distance < bestDistance - 1e-12) { bestDistance = distance; bestI = i; bestJ = j; }
    }
    const left = clusters[bestI], right = clusters[bestJ];
    const merged = [...left, ...right];
    merges.push({ left: [...left], right: [...right], merged: [...merged], distance: bestDistance, remainingClusters: clusters.length - 1 });
    clusters = clusters.filter((_, index) => index !== bestI && index !== bestJ);
    clusters.push(merged);
  }
  return { merges, finalCluster: clusters[0], linkage };
}
export function clustersAfterMerges(pointCount, merges, count) {
  let clusters = Array.from({ length: pointCount }, (_, index) => [index]);
  for (const merge of merges.slice(0, count)) {
    const left = clusters.findIndex(c => c.length === merge.left.length && c.every(v => merge.left.includes(v)));
    const right = clusters.findIndex(c => c.length === merge.right.length && c.every(v => merge.right.includes(v)));
    if (left < 0 || right < 0) continue;
    clusters = clusters.filter((_, i) => i !== left && i !== right);
    clusters.push([...merge.merged]);
  }
  return clusters;
}
