// this is my own for each and the refrence is arr.forEach method.
// refarace
let arr = [1, 2, 3, 4];
arr.forEach((eleement, index, Array) => console.log(eleement, index, Array)); 

// my for each
Array.prototype.myForEach = function (callback) {
    for (let i = 0; i < this.length; i++) {
            callback(this[i], i, this);
    }
};

arr.myForEach((eleement, index, Array) => console.log(eleement, index, Array))