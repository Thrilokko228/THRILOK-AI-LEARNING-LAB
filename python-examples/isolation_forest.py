import numpy as np
from sklearn.ensemble import IsolationForest

X = np.array([[1,1],[1.2,1.1],[.8,1.2],[1.1,.8],
              [1.4,1],[.9,.9],[1.3,1.3],[1.1,1.2],
              [5,5],[-4,6],[7,-3]])
model = IsolationForest(n_estimators=100, contamination="auto", random_state=42)
labels = model.fit_predict(X)
scores = -model.score_samples(X)
print("predictions:", labels)
print("anomaly scores:", scores.round(3))
