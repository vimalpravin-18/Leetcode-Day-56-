var regionsBySlashes = function(grid) {
    let n = grid.length;
    let size = n * 3;
    let expanded = Array.from({length: size}, () => Array(size).fill(0));

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === '/') {
                expanded[i*3][j*3+2] = 1;
                expanded[i*3+1][j*3+1] = 1;
                expanded[i*3+2][j*3] = 1;
            } else if (grid[i][j] === '\\') {
                expanded[i*3][j*3] = 1;
                expanded[i*3+1][j*3+1] = 1;
                expanded[i*3+2][j*3+2] = 1;
            }
        }
    }

    let dirs = [[1,0],[-1,0],[0,1],[0,-1]];

    const dfs = (x,y) => {
        if (x<0 || y<0 || x>=size || y>=size || expanded[x][y]===1) return;
        expanded[x][y] = 1;
        for (let [dx,dy] of dirs) dfs(x+dx, y+dy);
    };

    let regions = 0;
    for (let i=0;i<size;i++){
        for (let j=0;j<size;j++){
            if (expanded[i][j] === 0){
                dfs(i,j);
                regions++;
            }
        }
    }
    return regions;
};
