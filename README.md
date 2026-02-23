# Custom JavaScript Methods

This project contains custom implementations of common JavaScript array methods to better understand how they work internally. Each method is implemented as a prototype extension to the Array class.

## Implemented Methods

### 1. forEach
File: `forEach.js`
Description: Iterates through each element of the array without returning anything.
Custom Method: `Array.prototype.myForEach(callback)`
Parameters: callback(element, index, array)

### 2. map
File: `map.js`
Description: Creates a new array with the results of calling a provided function on every element.
Custom Method: `Array.prototype.myMap(callback)`
Parameters: callback(element, index, array)
Returns: New array with transformed elements

### 3. filter
File: `filter.js`
Description: Creates a new array with all elements that pass the test implemented by the provided function.
Custom Method: `Array.prototype.myFilter(callback)`
Parameters: callback(element, index, array)
Returns: New array with filtered elements

### 4. reduce
File: `reduce.js`
Description: Executes a reducer function on each element, resulting in a single output value.
Custom Method: `Array.prototype.myReduce(callback, initialValue)`
Parameters: callback(accumulator, currentValue, index, array), initialValue (optional)
Returns: Single accumulated value

## How to Run

Each file can be run independently using Node.js:

```bash
node forEach.js
node map.js
node filter.js
node reduce.js
```

## Code Analysis

### Common Patterns
All custom methods extend the Array prototype
They accept a callback function with parameters: (element, index, array)
They iterate through the array using a for loop
They maintain the same behavior as builtn methods

### Key Features
forEach: Pure iteration, no return value
map: Transforms each element and returns new array
filter: Tests each element and returns filtered array
reduce: Accumulates values into a single result, handles initial value properly

### Error Handling
The implementations assume valid inputs (arrays and functions)
No additional error checking is implemented beyond the builtn methods

## Learning Objectives
This project demonstrates:
Understanding of array iteration
Prototype extension in JavaScript
Callback function patterns
Implementation of higher order functions