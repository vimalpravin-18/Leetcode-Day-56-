var accountsMerge = function(accounts) {
    let graph = {};
    let emailToName = {};

    for (let acc of accounts) {
        let name = acc[0];
        for (let i = 1; i < acc.length; i++) {
            emailToName[acc[i]] = name;
            if (!graph[acc[i]]) graph[acc[i]] = new Set();
            if (i > 1) {
                graph[acc[i]].add(acc[i-1]);
                graph[acc[i-1]].add(acc[i]);
            }
        }
    }

    let seen = new Set();
    let res = [];

    const dfs = (email, list) => {
        seen.add(email);
        list.push(email);
        for (let nei of graph[email]) {
            if (!seen.has(nei)) dfs(nei, list);
        }
    };

    for (let email in graph) {
        if (!seen.has(email)) {
            let list = [];
            dfs(email, list);
            list.sort();
            res.push([emailToName[email], ...list]);
        }
    }
    return res;
};
