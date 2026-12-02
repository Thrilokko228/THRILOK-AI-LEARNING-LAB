# DBSCAN from scratch — Python standard library only
import math
points=[(1,1),(1.4,1.2),(1.1,1.7),(1.8,1.5),(2.1,1.1),(6,6),(6.4,6.2),(6.2,6.8),(6.9,6.5),(7.1,6.1),(4,8),(9,2)]
EPS,MIN_PTS=0.9,3
UNVISITED,NOISE=-2,-1
def distance(a,b):
    return math.sqrt(sum((x-y)**2 for x,y in zip(a,b)))
def neighbors(index):
    return [j for j,p in enumerate(points) if distance(points[index],p)<=EPS]
labels=[UNVISITED]*len(points)
cluster_id=0
for index in range(len(points)):
    if labels[index]!=UNVISITED: continue
    near=neighbors(index)
    if len(near)<MIN_PTS:
        labels[index]=NOISE
        continue
    cluster_id+=1
    labels[index]=cluster_id
    queue,cursor=list(near),0
    while cursor<len(queue):
        candidate=queue[cursor]
        cursor+=1
        if labels[candidate]==NOISE: labels[candidate]=cluster_id
        if labels[candidate]!=UNVISITED: continue
        labels[candidate]=cluster_id
        near_candidate=neighbors(candidate)
        if len(near_candidate)>=MIN_PTS:
            for neighbor in near_candidate:
                if neighbor not in queue: queue.append(neighbor)
print("Cluster labels:",labels)
print("Number of clusters:",cluster_id)
print("Noise point numbers:",[i+1 for i,v in enumerate(labels) if v==NOISE])
