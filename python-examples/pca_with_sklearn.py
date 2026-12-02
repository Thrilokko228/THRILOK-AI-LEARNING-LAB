# PCA demonstration using NumPy and scikit-learn
import numpy as np
from sklearn.decomposition import PCA

X = np.array([[2,1],[3,2],[4,2],[5,4],[6,4],[7,5],[3,1],[6,5]])
X_centered = X - X.mean(axis=0)
model = PCA(n_components=1)
Z = model.fit_transform(X_centered)
print("mean:", X.mean(axis=0))
print("reduced shape:", Z.shape)
print("explained variance ratio:", model.explained_variance_ratio_.round(4))
