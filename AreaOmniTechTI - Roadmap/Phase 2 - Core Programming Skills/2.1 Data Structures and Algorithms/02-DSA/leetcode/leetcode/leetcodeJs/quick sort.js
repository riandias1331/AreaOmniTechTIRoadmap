/**
 * 
 */

const quickSort = () => {

}

quickSort([12,66,3,22,4,7,7,1])



function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[0];
  const less = arr.slice(1).filter(x => x < pivot);
  const greater = arr.slice(1).filter(x => x >= pivot);
  return [...quickSort(less), pivot, ...quickSort(greater)];
}
