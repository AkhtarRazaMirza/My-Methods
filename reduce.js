// noe i am going to build my own reduce 
let arr = [1, 2, 3, 4];

// in built reduce
let inbuiltReduce = arr.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
})
console.log(inbuiltReduce);


// my own reduce
Array.prototype.myReduce = function (callback, initialValue) {
    let accumulator = initialValue;
    let startIndex = 0;

    // if there no enitial value
    if (accumulator === undefined) {
        accumulator = this[0];
        startIndex = 1;
    }

    for (let i = startIndex; i < this.length; i++) {
        accumulator = callback(accumulator, this[i], i, this);
    }

    return accumulator;
};

let myOwnReduce = arr.myReduce((accumulator, currentValue) => {
    return accumulator + currentValue;
})
console.log(myOwnReduce);
