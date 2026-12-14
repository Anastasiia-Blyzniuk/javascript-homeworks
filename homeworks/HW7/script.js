Array.prototype.myForEach = function(callback) {
    for (let i = 0; i < this.length; i++) {
        callback(this[i], i, this);
    }
};

Array.prototype.myFilter = function(callback) {
    const result = [];

    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            result.push(this[i]);
        }
    }

    return result;
};

const numbers = [10, 20, 30, 40];

numbers.myForEach((number, index) => {
    console.log('ForEach:', index, number);
});

const numbers2 = [10, 15, 20, 25, 30];

const filteredNumbers = numbers2.myFilter(number => number > 20);

console.log('Filter:', filteredNumbers);
