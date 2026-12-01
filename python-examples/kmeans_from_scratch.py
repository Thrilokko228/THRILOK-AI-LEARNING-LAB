"""A tiny K-Means example with two clusters and two dimensions."""

points = [(1, 2), (1, 3), (2, 2), (8, 8), (9, 8), (8, 9)]
centroids = [points[0], points[3]]

for _ in range(10):
    clusters = [[], []]
    for point in points:
        distances = [sum((a - b) ** 2 for a, b in zip(point, center)) for center in centroids]
        clusters[distances.index(min(distances))].append(point)
    updated = []
    for index, cluster in enumerate(clusters):
        if not cluster:
            updated.append(centroids[index])
        else:
            updated.append(tuple(sum(p[d] for p in cluster) / len(cluster) for d in range(2)))
    if updated == centroids:
        break
    centroids = updated

print("centroids:", centroids)
for point in points:
    distances = [sum((a - b) ** 2 for a, b in zip(point, center)) for center in centroids]
    print(point, "-> cluster", distances.index(min(distances)))
