//Prime Check
// Time Complexity: O(sqrt(n))
// Space Complexity: O(1)
function isPrime(n) {
    // Your code here
    if (n < 2) {
        return 'Not Prime';
    }
    for (let d = 2; d * d <= n; d++){
        if (n % d === 0) {
            return 'Not Prime';
        }
    }
    return 'Prime';
}