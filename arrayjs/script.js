let arr = [1, 2, 4, 5, 7]
//  Index  0, 1, 2, 3, 4

arr[0] = 5666;
// console.log(arr, typeof arr); // it
// console.log(arr.length)

// console.log(arr[0])
// console.log(arr[2])
// console.log(arr[4])

console.log(arr.toString()) // it will convert the array into string
console.log(arr.join(" and ")) // it will convert the array into string and join the elements with "and" in between


 
// let numbers = [1, 2, 3, 4, 5] 
// numbers.splice(1, 2)    // it will remove 2 elements from index 1
// numbers.splice(1, 3)  // it will remove 3 elements from index 1
// numbers.splice(1, 3, 222, 333) // it will remove 3 elements from index 1 and add 222 and 333 in their place
// (4) [1, 222, 333, 5]
