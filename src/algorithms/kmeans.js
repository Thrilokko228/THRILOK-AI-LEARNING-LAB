// Small, deterministic K-Means implementation for educational datasets.
function squaredDistance(a, b) {
  return a.reduce((sum, value, index) => sum + (value - b[index]) ** 2, 0);
}

export function kMeans(points, k, maxIterations = 50) {
  if (!points.length) throw new Error("Provide at least one point.");
  if (!Number.isInteger(k) || k < 1 || k > points.length) {
    throw new Error("k must be an integer between 1 and the number of points.");
  }
  const dimensions = points[0].length;
  if (points.some(point => point.length !== dimensions)) {
    throw new Error("All points must have the same number of dimensions.");
  }
  let centroids = points.slice(0, k).map(point => [...point]);
  let labels = points.map(() => -1);
  for (let iteration = 0; iteration < maxIterations; iteration += 1) {
    let changed = false;
    labels = points.map(point => {
      let best = 0;
      for (let c = 1; c < centroids.length; c += 1) {
        if (squaredDistance(point, centroids[c]) < squaredDistance(point, centroids[best])) best = c;
      }
      return best;
    });
    const next = centroids.map((centroid, cluster) => {
      const members = points.filter((point, index) => labels[index] === cluster);
      if (!members.length) return centroid;
      return Array.from({ length: dimensions }, (_, dimension) =>
        members.reduce((sum, point) => sum + point[dimension], 0) / members.length
      );
    });
    changed = next.some((centroid, i) => squaredDistance(centroid, centroids[i]) > 1e-12);
    centroids = next;
    if (!changed) break;
  }
  return { labels, centroids };
}

export function assignClusters(points, centroids) {
  if (!centroids.length) throw new Error("Provide at least one centroid.");
  return points.map(point => {
    let best = 0;
    for (let index = 1; index < centroids.length; index += 1) {
      if (squaredDistance(point, centroids[index]) < squaredDistance(point, centroids[best])) best = index;
    }
    return best;
  });
}

export function updateCentroids(points, labels, centroids) {
  if (points.length !== labels.length) throw new Error("Each point must have one cluster label.");
  return centroids.map((centroid, cluster) => {
    const members = points.filter((point, index) => labels[index] === cluster);
    if (!members.length) return [...centroid];
    return Array.from({ length: centroid.length }, (_, dimension) =>
      members.reduce((sum, point) => sum + point[dimension], 0) / members.length
    );
  });
}
