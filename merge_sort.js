export function mergeSort(arr) {

	if(arr.length <= 1) {
		return arr
	} else {
		var n = arr.slice(0, arr.length/2)
		var m = arr.slice(arr.length/2, arr.length)

		merge(mergesort(n), mergeSort(m))
		
	}
}

export function merge(arr1, arr2) {

	
	return sortedArr
}

console.log(mergeSort([]))
console.log(mergeSort([3]))
console.log(mergeSort([1,2,3,4]))
console.log(mergeSort([5,7,13,9,4]))