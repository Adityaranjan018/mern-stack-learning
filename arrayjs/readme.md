
# ArrayJS - JavaScript Array Practice

Practice of JavaScript Arrays for MERN Stack Learning.

## What is an Array?

An Array is a collection of values stored in one variable. Index starts from 0.

```js
let arr = [1, 2, 4, 5, 7];
// arr[0] = 1, arr[1] = 2
arr[0] = 5666; // Change value by index
## Files

### 1. `index.html`
Connects all JS files to the browser.
<script src="script.js"></script>
<script src="loops.js"></script>
<script src="mfr.js"></script>
### 2. `script.js` - Array Basics

*toString()* - Converts Array to String
arr.toString() // "1,2,4,5,7"
*join()* - Joins elements with a separator
arr.join(" and ") // "1 and 2 and 4 and 5 and 7"
*splice()* - Removes / Adds elements. It changes the original array.
// splice(start, deleteCount, newItems)
a.splice(1, 2) // Removes 2 elements from index 1
a.splice(1, 3, 222, 333) // Removes 3 elements and adds 222, 333
### 3. `loops.js` - Loops

*for loop* - Use when index is needed
for(let i = 0; i < a.length; i++){
  console.log(a[i]);
}
*forEach* - Use for every element
a.forEach((value, index, arr) => {
  console.log(value, index);
});
*for...in* - Use for Object keys
for(const key in obj){
  console.log(key); // "a", "b"
}
*for...of* - Use for Array values
for(const value of a){
  console.log(value);
}
> Interview: `for...in` gives key, `for...of` gives value

### 4. `mfr.js` - Map Filter Reduce

*map()* - Changes every element, returns a new array
arr.map(e => e**2) // [1, 169, 25, 49, 121]
*filter()* - Keeps only elements where condition is true
arr.filter(e => e > 7) // [13, 11]
*reduce()* - Combines all elements into one single value
[1, 2, 3, 4, 5, 6].reduce((a, b) => a + b) // 21
> Memory Trick: map = transform all, filter = select few, reduce = combine into one

## How to Run

1. Open `index.html` in the browser
2. Press F12 -> Console to see the output
