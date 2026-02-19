// =============================
// Q1. Get the first n elements
// =============================
function firstN(arr, n) {
    if (n <= 0) return [];
    return arr.slice(0, n);
}

let arr1 = [7, 9, 0, -2];
console.log("First n elements:", firstN(arr1, 3)); // [7, 9, 0]


// =============================
// Q2. Get the last n elements
// =============================
function lastN(arr, n) {
    if (n <= 0) return [];
    return arr.slice(-n);
}

let arr2 = [7, 9, 0, -2];
console.log("Last n elements:", lastN(arr2, 3)); // [9, 0, -2]


// =============================
// Q3. Check if string is blank
// =============================
function isBlank(str) {
    return str.trim().length === 0;
}

console.log("Is blank:", isBlank(""));       // true
console.log("Is blank:", isBlank("   "));    // true
console.log("Is blank:", isBlank("Hello"));  // false


// ==============================================
// Q4. Check if character at index is lowercase
// ==============================================
function isLowerCaseAt(str, index) {
    let char = str.charAt(index);
    return char >= 'a' && char <= 'z';
}

console.log("Is lowercase:", isLowerCaseAt("JavaScript", 1)); // true
console.log("Is lowercase:", isLowerCaseAt("JavaScript", 0)); // false


// ==================================
// Q5. Strip leading & trailing spaces
// ==================================
function trimString(str) {
    return str.trim();
}

console.log("Trimmed string:", trimString("   Hello World   "));


// ==================================
// Q6. Check if element exists in array
// ==================================
function elementExists(arr, element) {
    return arr.includes(element);
}

let arr3 = [1, 2, 3, 4, 5];
console.log("Element exists:", elementExists(arr3, 3)); // true
console.log("Element exists:", elementExists(arr3, 9)); // false
