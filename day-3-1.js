import fs from 'fs';

const txt = fs.readFileSync('day-3-data.txt', 'utf8');
const testArr = txt.trim().split(/\r?\n/).map(string => string);

let squareNumber = 0;
let arr1=0;
let arr2=0;
let char1=0;
let char2=0;
let charIndex2=0;

for (let arrIndex = 0; arrIndex < testArr.length; arrIndex++){
    for (let charIndex =0; charIndex < testArr[arrIndex].length; charIndex++){
        if ((testArr[arrIndex])[charIndex] === "#"){  
            arr1 = arrIndex;
            char1 = charIndex;
            charIndex2 = charIndex+1;
            for (charIndex2; charIndex2 < testArr[arrIndex].length; charIndex2++){
                if ((testArr[arr1])[char1] === "#"){
                    char2 = charIndex2;
                    arr2 = arr1 + char2 - char1;
                    if ((arr2< testArr.length) && ((testArr[arr1])[char1] === "#") && ((testArr[arr1])[char2] === "#") && ((testArr[arr2])[char1] === "#") && ((testArr[arr2])[char2] === "#")){
                        squareNumber++;
                    };
                };  
            };
        };
    };
};

console.log(squareNumber);