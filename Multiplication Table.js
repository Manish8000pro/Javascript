// Multiplication Table
function multiplicationTable(n) {
    const lines = [];
    for (let i = 1; i <= 10; i++) lines.push(`${n} x ${i} = ${n * i}`);
    return lines.join('\n');
} 