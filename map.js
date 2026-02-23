// i am going to create my own map 

// test array
let arr = [1, 2, 3, 4];

// in built map
let inbuiltMap = arr.map((element, index, array) => {
    console.log(element, index, array);
    return element * 2;
})
console.log(inbuiltMap);


// my own map
Array.prototype.myMap = function map(callback) {
    let tepArr = [];
    for (let i = 0; i < this.length; i++) {
        tepArr.push(callback(this[i] , i, this))
    }
    return tepArr
}
let myOwnMap = arr.myMap((element, index, array) => {
    console.log(element, index, array);
    return element * 2;
})
console.log(myOwnMap);