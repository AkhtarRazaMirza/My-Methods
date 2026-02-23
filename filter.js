// i am going to create my oen filter 
// test array
let arr = [1, 2, 3, 4];

// in built filter
let inbuiltfilter = arr.filter((element, index, array) => {
    console.log(element, index, array);
    return element % 2 === 0;
})
console.log(inbuiltfilter);


// my own reduce
Array.prototype.myFilter = function map(callback) {
    let tepArr = [];
    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            tepArr.push(this[i])
        }
    }
    return tepArr
}
let myOwnFilter = arr.myFilter((element, index, array) => {
    console.log(element, index, array);
    return element % 2 === 0;
})
console.log(myOwnFilter);