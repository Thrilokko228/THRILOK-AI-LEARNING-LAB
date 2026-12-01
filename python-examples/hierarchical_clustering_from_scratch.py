# Agglomerative hierarchical clustering (single linkage), Python standard library only
import math
points = [(1, 1), (1.5, 2), (2, 1.2), (6, 6), (6.5, 7), (7, 6.2)]
def distance(a, b):
    return math.sqrt(sum((x-y)**2 for x, y in zip(a, b)))
def cluster_distance(a, b):
    return min(distance(points[i], points[j]) for i in a for j in b)
clusters = [[i] for i in range(len(points))]
while len(clusters) > 1:
    best = (float("inf"), None, None)
    for i in range(len(clusters)):
        for j in range(i + 1, len(clusters)):
            d = cluster_distance(clusters[i], clusters[j])
            if d < best[0]:
                best = (d, i, j)
    d, i, j = best
    left, right = clusters[i], clusters[j]
    print("Merge", [v+1 for v in left], "+", [v+1 for v in right], "at", round(d, 3))
    merged = left + right
    clusters = [c for n, c in enumerate(clusters) if n not in (i, j)]
    clusters.append(merged)
print("Final cluster:", [v+1 for v in clusters[0]])
