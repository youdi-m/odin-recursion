export function fibs(num) {

	if (num == 0) return [0]
	if (num == 1) return [0,1]

	var arr = [0,1]
	var itr = 2

	while (itr < num) {
		arr.push(arr[arr.length-1] + arr[arr.length-2])
		itr++
	}
	return arr
}

export function fibsRec(num, arr = []) {

	if (num == 0) return [0]
	if (num == 1) return [0,1]

	if(arr.length == 0) {
		arr.push(0,1)
	}

	if (num <= 2) {
		return arr
	} else {
		arr.push(arr[arr.length-1] + arr[arr.length-2])
		num--
		return fibsRec(num, arr)
	}
}


//console.log(fibs(0))
//console.log(fibs(1))
//console.log(fibs(8))
//console.log(fibs(28))
//console.log(fibs(115))
//console.log(fibs(311))

console.log(fibsRec(0))
console.log(fibsRec(1))
console.log(fibsRec(8))
console.log(fibsRec(28))
//console.log(fibsRec(115))
//console.log(fibsRec(311))
