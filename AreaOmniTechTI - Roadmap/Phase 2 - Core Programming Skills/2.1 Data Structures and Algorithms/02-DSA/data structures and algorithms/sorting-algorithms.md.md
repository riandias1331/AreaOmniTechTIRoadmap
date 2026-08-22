# Sorting Algorithms (JS, Python, Java, C++, C, C# e TypeScript)

Este documento apresenta implementações de **Quick Sort**, **Merge Sort**, **Bubble Sort**, **Insertion Sort**, **Selection Sort**, **Heap Sort**, **Counting Sort** e **Radix Sort** em várias linguagens.

---

## 🟦 JavaScript

### Quick Sort

```javascript
function quickSort(arr) { if (arr.length <= 1) return arr; const pivot = arr[arr.length - 1]; const left = [], right = []; for (let i = 0; i < arr.length - 1; i++) { if (arr[i] < pivot) left.push(arr[i]); else right.push(arr[i]); } return [...quickSort(left), pivot, ...quickSort(right)]; }
```

### Merge Sort

```javascript
function mergeSort(arr) { if (arr.length <= 1) return arr; const mid = Math.floor(arr.length / 2); const left = mergeSort(arr.slice(0, mid)); const right = mergeSort(arr.slice(mid)); return merge(left, right); } function merge(left, right) { const result = []; while (left.length && right.length) { if (left[0] < right[0]) result.push(left.shift()); else result.push(right.shift()); } return [...result, ...left, ...right]; }
```

### Bubble Sort

```javascript
function bubbleSort(arr) { let n = arr.length; for (let i = 0; i < n-1; i++) { for (let j = 0; j < n-i-1; j++) { if (arr[j] > arr[j+1]) { [arr[j], arr[j+1]] = [arr[j+1], arr[j]]; } } } return arr; }
```

### Insertion Sort

```javascript
function insertionSort(arr) { for (let i = 1; i < arr.length; i++) { let key = arr[i]; let j = i - 1; while (j >= 0 && arr[j] > key) { arr[j+1] = arr[j]; j--; } arr[j+1] = key; } return arr; }
```

### Selection Sort

```javascript
function selectionSort(arr) { let n = arr.length; for (let i = 0; i < n-1; i++) { let minIdx = i; for (let j = i+1; j < n; j++) { if (arr[j] < arr[minIdx]) minIdx = j; } [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]]; } return arr; }
```

### Heap Sort

```javascript
function heapSort(arr) { let n = arr.length; function heapify(n, i) { let largest = i; let l = 2*i+1; let r = 2*i+2; if (l < n && arr[l] > arr[largest]) largest = l; if (r < n && arr[r] > arr[largest]) largest = r; if (largest != i) { [arr[i], arr[largest]] = [arr[largest], arr[i]]; heapify(n, largest); } } for (let i = Math.floor(n/2)-1; i >=0; i--) heapify(n, i); for (let i = n-1; i>=0; i--) { [arr[0], arr[i]] = [arr[i], arr[0]]; heapify(i,0); } return arr; }
```

### Counting Sort

```javascript
function countingSort(arr, maxVal) { let count = Array(maxVal+1).fill(0); arr.forEach(num => count[num]++); let z=0; for (let i=0;i<count.length;i++) { while(count[i]-->0) arr[z++] = i; } return arr; }
```

### Radix Sort

```javascript
function radixSort(arr) { let max = Math.max(...arr); let exp = 1; while (Math.floor(max/exp) >0) { countingSortByDigit(arr, exp); exp*=10; } return arr; } function countingSortByDigit(arr, exp) { let n = arr.length; let output = Array(n).fill(0); let count = Array(10).fill(0); for (let i=0;i<n;i++) count[Math.floor(arr[i]/exp)%10]++; for (let i=1;i<10;i++) count[i]+=count[i-1]; for (let i=n-1;i>=0;i--) { output[count[Math.floor(arr[i]/exp)%10]-1]=arr[i]; count[Math.floor(arr[i]/exp)%10]--; } for (let i=0;i<n;i++) arr[i]=output[i]; }
```
