let arr = [4,5,2,25];

function nextGreaterElements(arr) {
    const result = Array(arr.length).fill(-1);
    const i = [];

    for (let i = 0; i < arr.length; i++) {
        while (i.length > 0 && arr[i]  
            >arr[i[i.length - 1]]) {
            result[i.pop()] = arr[i];
        }
        i.push(i);
    }

    return result;
}

console.log(nextGreaterElements(arr));
