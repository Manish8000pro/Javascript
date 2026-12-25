// Time Converter
// Time complexity o(1)
// Space Complexity O(1)
function convertSeconds(totalSeconds) {
    // Your code here
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    const pad = x => String(x).padStart(2, '0');
    return `${pad(h)}:${pad(m)}:${pad(s)}`;
}