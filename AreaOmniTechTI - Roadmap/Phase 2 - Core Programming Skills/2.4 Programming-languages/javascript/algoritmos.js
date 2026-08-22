// =============================
// 📁 algoritmos.js
// Principais algoritmos em JavaScript com comentários explicativos
// =============================

// 1. Linear Search
// Percorre o array procurando o elemento alvo
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

// 2. Binary Search
// Busca binária em array ORDENADO
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

// 3. Bubble Sort
// Algoritmo de ordenação simples (troca repetitiva)
function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}

// 4. Quick Sort
// Ordenação recursiva usando um pivô
function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[0];
  const less = arr.slice(1).filter(x => x < pivot);
  const greater = arr.slice(1).filter(x => x >= pivot);
  return [...quickSort(less), pivot, ...quickSort(greater)];
}

// 5. Factorial (recursion)
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

// 6. Fibonacci (recursive)
function fibonacci(n) {
  if (n < 2) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// 7. Fibonacci with Memoization (optimized)
function fibonacciMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n < 2) return n;
  memo[n] = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
  return memo[n];
}

// 8. Reverse a string
function reverseString(str) {
  return str.split('').reverse().join('');
}

// 9. Check Palindrome
function isPalindrome(str) {
  return str === str.split('').reverse().join('');
}

// 10. Check Anagram
function isAnagram(s1, s2) {
  return s1.split('').sort().join('') === s2.split('').sort().join('');
}

// 11. Sieve of Eratosthenes (prime numbers up to n)
function sieveOfEratosthenes(n) {
  const primes = Array(n + 1).fill(true);
  primes[0] = primes[1] = false;

  for (let i = 2; i * i <= n; i++) {
    if (primes[i]) {
      for (let j = i * i; j <= n; j += i) {
        primes[j] = false;
      }
    }
  }

  return primes.map((isPrime, i) => isPrime ? i : -1).filter(x => x !== -1);
}

// 12. Two Sum (LeetCode)
function twoSum(nums, target) {
  const map = {};
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map[complement] !== undefined) return [map[complement], i];
    map[nums[i]] = i;
  }
}

// 13. Reverse Linked List
function reverseList(head) {
  let prev = null;
  let curr = head;

  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }

  return prev;
}

// 14. Merge Two Sorted Lists
function mergeTwoLists(l1, l2) {
  let dummy = { next: null };
  let current = dummy;

  while (l1 && l2) {
    if (l1.val < l2.val) {
      current.next = l1;
      l1 = l1.next;
    } else {
      current.next = l2;
      l2 = l2.next;
    }
    current = current.next;
  }

  current.next = l1 || l2;
  return dummy.next;
}

// 15. Palindrome Number
function isPalindromeNumber(x) {
  return x.toString() === x.toString().split('').reverse().join('');
}
