//Grade Calculator
// Time Complexity: O(1);
// Space Complexity: O(1);
function calculateGrade(score) {
    // Your code here
    if (score < 0 || score > 100) return 'Invalid';
    if (score >= 90) return 'A';
    if (score >= 75) return 'B';
    if (score >= 60) return 'C';
    if (score >= 40) return 'D';
    return 'F';
}