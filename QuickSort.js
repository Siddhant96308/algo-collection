// QuickSort function
function quickSort(arr) {
    if (arr.length <= 1) return arr; // Base case

    const pivot = arr[arr.length - 1]; // Choose last element as pivot
    const left = [];
    const right = [];

    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] < pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }

    return [...quickSort(left), pivot, ...quickSort(right)];
}

// Example usage
const array = [9, 3, 7, 1, 5, 2, 8];
console.log("Original Array:", array);
const sortedArray = quickSort(array);
console.log("Sorted Array:", sortedArray);
