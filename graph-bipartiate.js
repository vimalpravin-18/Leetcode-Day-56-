var isBipartite = function(graph) {
    let n = graph.length;
    let colors = new Array(n).fill(0);

    const dfs = (node, color) => {
        if (colors[node] !== 0) return colors[node] === color;
        colors[node] = color;
        for (let nei of graph[node]) {
            if (!dfs(nei, -color)) return false;
        }
        return true;
    };

    for (let i = 0; i < n; i++) {
        if (colors[i] === 0 && !dfs(i, 1)) return false;
    }
    return true;
};
