import numpy as np
from sklearn.manifold import TSNE
from sklearn.preprocessing import StandardScaler

X = np.array([
    [1, 1, 0], [1.2, .9, .1], [.8, 1.1, 0],
    [5, 5, 4.8], [5.2, 4.9, 5], [4.8, 5.1, 5.2],
    [9, 1, 8], [9.2, .8, 8.1], [8.8, 1.2, 7.9]
])
X = StandardScaler().fit_transform(X)
embedding = TSNE(n_components=2, perplexity=2, init="pca",
                 learning_rate="auto", max_iter=500,
                 random_state=42).fit_transform(X)
print("embedding shape:", embedding.shape)
print("first point:", embedding[0].round(3))
