//Number Pyramid
// Time Complexity: O(n^2);
// space complexity O()
function numberPyramid(n) {
    // Your code here
    const rows = [];
    for (let i = 1; i <= n; i++) {
        const row = [];
        for (let j = 1; j <= i; j++){
            row.push(j);
        }
        rows.push(row.join(''));
    }
    return rows.join('\n');
}