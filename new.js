
const readlineSync = require('readline-sync');

let array = [80,90,30,50,70,49,36,78];

let count = 0;
for(let i = 0 ; i < array.length ; i++){
    if (array[i] >= 60){
        count++;
    }
}
console.log(count);