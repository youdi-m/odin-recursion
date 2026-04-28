export function mergeSort(arr) {

	if(arr.length <= 1) {
		return arr
	} else {
		var n = arr.slice(0, arr.length/2)
		var m = arr.slice(arr.length/2, arr.length)

		return merge(mergeSort(n), mergeSort(m))
	}
}

export function merge(arr1, arr2) {
	var mergeArray = []

	while(arr1.length != 0 && arr2.length != 0) {
		if(arr1[0] <= arr2[0]) {
			mergeArray.push(arr1[0])
			arr1.splice(0,1)
		}
		else {
			mergeArray.push(arr2[0])
			arr2.splice(0,1)
		}
	}
	if(arr1.length != 0) {
		mergeArray.push(...arr1)
	} else {
		mergeArray.push(...arr2)
	}

	return mergeArray
}

console.log(mergeSort([]))
console.log(mergeSort([3]))
console.log(mergeSort([1,2,3,4]))
console.log(mergeSort([5,7,13,9,4]))
console.log(mergeSort([42, 7, 91, 3, 55, 28, 14, 76, 39, 61]))
console.log(mergeSort([84, 17, 63, 5, 49, 31, 72, 8, 95, 26, 57, 13, 88, 44, 19, 67, 38, 2, 71, 53]))
