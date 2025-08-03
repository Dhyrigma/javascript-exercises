const removeFromArray = function(array, ...args){
    if(args.length === 0) {
        return array;
    }

    // Filter the array to remove elements that are included in args
    // args is an array of elements to be removed
    return array.filter(item => !args.includes(item));
};

// Do not edit below this line
module.exports = removeFromArray;
