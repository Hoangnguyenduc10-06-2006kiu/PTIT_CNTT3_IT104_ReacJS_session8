function reverseArray(arr) {
    const result = [...arr];
    const n = result.length;
    for (let i = 0; i < n / 2; i++) {
        const temp = result[i];
        result[i] = result[n - 1 - i];
        result[n - 1 - i] = temp;
    }
    return result;
}
console.log(reverseArray([1, 2, 3, 4]));
console.log(reverseArray(["a", "b", "c"]));
