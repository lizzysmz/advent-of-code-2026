import fs from 'fs';

const txt = fs.readFileSync('day-3-data.txt', 'utf8');
const testArr = txt.trim().split(/\r?\n/).map(string => string);

let squareNumber = 0;
let arr1=0;
let arr2=0;
let arr3=0;
let arr4=0;
let char1=0;
let char2=0;
let char3=0;
let char4=0;
let rotation=0;
let separation=0;
let charIndex2=0;
let arrIndex2=0;

function checkCoords(arr1, char1, arr2, char2, array){
    if ((char2!=char1) && (char2 > char1) && (arr2 >= arr1)){
        rotation = arr2-arr1;
        separation = char2-char1+rotation;
        char4 = char2-rotation;
        char3 = char1-rotation;
        arr4 = arr1+separation;
        arr3 = arr4-rotation;

        if ((arr2<array.length) && ((array[arr1])?.[char1] === "#") && ((array[arr2])?.[char2] === "#") && ((array[arr3])?.[char3] === "#") && ((array[arr4])?.[char4] === "#")){
        squareNumber++;
        ;}
    };
};

for (let arrIndex = 0; arrIndex < testArr.length; arrIndex++){
    for (let charIndex =0; charIndex < testArr[arrIndex].length; charIndex++){
        if ((testArr[arrIndex])[charIndex] === "#"){  
            arr1 = arrIndex;
            char1 = charIndex;
            charIndex2 = charIndex+1;
            arrIndex2 = arrIndex;
            for (charIndex2; arrIndex2 < testArr.length; charIndex2++){
                if ((testArr[arrIndex2])[charIndex2] === "#"){
                    char2 = charIndex2;
                    arr2 = arrIndex2;
                    checkCoords(arr1, char1, arr2, char2, testArr);
                };
                if (charIndex2 === testArr[arrIndex2].length){
                    arrIndex2++;
                    charIndex2 = 0;
                };
            };
        };
    };
};


console.log(squareNumber);