/**
 * Creates a 2D matrix with the given number of rows and columns.
 * @param {number} rows - Number of rows.
 * @param {number} cols - Number of columns.
 * @param {*} initialValue - Initial value for each cell (optional).
 * @returns {Array<Array<*>>} The created matrix.
 */
function createMatrix(rows, cols, initialValue = 0) {
    return Array.from({ length: rows }, () =>
        Array.from({ length: cols }, () => initialValue)
    );
}

// Example usage:
const matrix = createMatrix(3, 4, 1);
console.log(matrix);
// Output: [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]]