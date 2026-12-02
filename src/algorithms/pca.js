// Principal Component Analysis using covariance and the Jacobi eigenvalue method.
function validatePoints(points){
 if(!Array.isArray(points)||points.length<2)throw new Error("PCA needs at least two observations.");
 const dimensions=Array.isArray(points[0])?points[0].length:0;
 if(!dimensions||points.some(row=>!Array.isArray(row)||row.length!==dimensions||row.some(v=>!Number.isFinite(v))))throw new Error("Observations must have equal dimensions and finite numeric values.");
 return dimensions;
}
function jacobiEigen(matrix,tolerance=1e-12){
 const n=matrix.length,A=matrix.map(row=>[...row]),V=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:0));
 const maxIterations=Math.max(1,100*n*n);
 for(let iteration=0;iteration<maxIterations;iteration++){
  let p=0,q=0,max=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(A[i][j])>max){max=Math.abs(A[i][j]);p=i;q=j;}
  if(max<tolerance)break;
  const angle=.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(angle),s=Math.sin(angle);
  const app=A[p][p],aqq=A[q][q],apq=A[p][q];
  A[p][p]=c*c*app-2*s*c*apq+s*s*aqq;
  A[q][q]=s*s*app+2*s*c*apq+c*c*aqq;
  A[p][q]=0;A[q][p]=0;
  for(let k=0;k<n;k++)if(k!==p&&k!==q){
   const akp=A[k][p],akq=A[k][q];
   A[k][p]=A[p][k]=c*akp-s*akq;
   A[k][q]=A[q][k]=s*akp+c*akq;
  }
  for(let k=0;k<n;k++){
   const vkp=V[k][p],vkq=V[k][q];
   V[k][p]=c*vkp-s*vkq;
   V[k][q]=s*vkp+c*vkq;
  }
 }
 return {values:A.map((row,i)=>row[i]),vectors:Array.from({length:n},(_,column)=>V.map(row=>row[column]))};
}
export function pca(points,components=2){
 const dimensions=validatePoints(points);
 if(!Number.isInteger(components)||components<1||components>dimensions)throw new Error("Component count must be between 1 and the feature count.");
 const mean=Array.from({length:dimensions},(_,j)=>points.reduce((sum,row)=>sum+row[j],0)/points.length);
 const centered=points.map(row=>row.map((value,j)=>value-mean[j]));
 const covariance=Array.from({length:dimensions},(_,i)=>Array.from({length:dimensions},(_,j)=>centered.reduce((sum,row)=>sum+row[i]*row[j],0)/(points.length-1)));
 const eigen=jacobiEigen(covariance);
 const order=eigen.values.map((value,index)=>({value:Math.max(0,value),vector:eigen.vectors[index]})).sort((a,b)=>b.value-a.value);
 const totalVariance=order.reduce((sum,item)=>sum+item.value,0);
 const selected=order.slice(0,components);
 const projected=centered.map(row=>selected.map(item=>row.reduce((sum,value,j)=>sum+value*item.vector[j],0)));
 return {mean,covariance,eigenvalues:order.map(item=>item.value),components:selected.map(item=>item.vector),projected,explainedVariance:selected.map(item=>totalVariance?item.value/totalVariance:0),totalVariance};
}
