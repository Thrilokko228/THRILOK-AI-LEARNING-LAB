image = [[0,0,0,0,0],[0,1,1,1,0],[0,1,1,1,0],[0,1,1,1,0],[0,0,0,0,0]]
kernel = [[-1,-1,-1],[-1,8,-1],[-1,-1,-1]]
output=[]
for i in range(len(image)-2):
    row=[]
    for j in range(len(image[0])-2):
        row.append(sum(image[i+r][j+c]*kernel[r][c] for r in range(3) for c in range(3)))
    output.append(row)
print("feature map:")
for row in output: print(row)
