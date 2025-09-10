var findSmallestSetOfVertices = function(n, edges) {
    let indegree = new Array(n).fill(0);
    for (let [u,v] of edges) indegree[v]++;
    let result = [];
    for (let i=0;i<n;i++){
        if (indegree[i]===0) result.push(i);
    }
    return result;
};
