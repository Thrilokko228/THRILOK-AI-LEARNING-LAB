# PCA from scratch for two features — Python standard library only
import math

X = [(2,1),(3,2),(4,2),(5,4),(6,4),(7,5),(3,1),(6,5)]
n = len(X)
mean_x = sum(row[0] for row in X) / n
mean_y = sum(row[1] for row in X) / n
centered = [(x-mean_x, y-mean_y) for x,y in X]

# Sample covariance matrix: [[a, b], [b, d]]
a = sum(x*x for x,y in centered) / (n-1)
b = sum(x*y for x,y in centered) / (n-1)
d = sum(y*y for x,y in centered) / (n-1)

# Closed-form eigenvalues for a symmetric 2x2 matrix
middle = (a+d) / 2
radius = math.sqrt(((a-d)/2)**2 + b*b)
largest = middle + radius
smallest = middle - radius

# Direction of the largest eigenvector
angle = 0.5 * math.atan2(2*b, a-d)
pc1 = (math.cos(angle), math.sin(angle))
scores = [x*pc1[0] + y*pc1[1] for x,y in centered]
explained_ratio = largest / (largest + smallest)

print("mean:", [round(mean_x,4), round(mean_y,4)])
print("PC1:", [round(pc1[0],4), round(pc1[1],4)])
print("explained variance ratio:", round(explained_ratio,4))
print("projected values:", [round(value,4) for value in scores])
