"""K-Means clustering from scratch using only Python's standard library."""

points = [
    (1, 2), (1, 3), (2, 2), (2, 3), (3, 2),
    (8, 8), (9, 8), (8, 9), (9, 9), (7, 8),
]
k = 2
centroids = [points[0], points[5]]


def squared_distance(point, center):
    return sum((a - b) ** 2 for a, b in zip(point, center))


for iteration in range(20):
    # Assignment: select the nearest centroid for each point.
    labels = []
    for point in points:
        distances = [squared_distance(point, center) for center in centroids]
        labels.append(distances.index(min(distances)))

    # Update: replace each centroid with the mean of its cluster.
    new_centroids = []
    for cluster_id in range(k):
        members = [
            point for point, label in zip(points, labels)
            if label == cluster_id
        ]
        if members:
            mean_x = sum(point[0] for point in members) / len(members)
            mean_y = sum(point[1] for point in members) / len(members)
            new_centroids.append((mean_x, mean_y))
        else:
            # Keep an empty cluster's previous centroid.
            new_centroids.append(centroids[cluster_id])

    if new_centroids == centroids:
        break
    centroids = new_centroids

print("Cluster labels:", labels)
print("Centroids:", centroids)
print("Iterations:", iteration + 1)
