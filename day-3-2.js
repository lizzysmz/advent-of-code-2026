import fs from 'fs';

const txt = fs.readFileSync('day-3-data.txt', 'utf8');
const testArr = txt.trim().split(/\r?\n/).map(string => string);

let squareNumber = 0;

function checkCoords(arr1, char1, arr2, char2, array){
    if ((char2!=char1) && (char2 > char1) && (arr2 >= arr1)){
        let char4 = char2-arr2+arr1;
        let char3 = char1-arr2+arr1;
        let arr4 = char2-char1+arr2;
        let arr3 = arr4-arr2+arr1;

        if (((array[arr3])?.[char3] === "#") && ((array[arr4])?.[char4] === "#")){
        squareNumber++;
        };
    };
};

for (let arrIndex = 0; arrIndex < testArr.length; arrIndex++){
    for (let charIndex =0; charIndex < testArr[arrIndex].length; charIndex++){
        if ((testArr[arrIndex])[charIndex] === "#"){
            let charIndex2 = charIndex+1;
            let arrIndex2 = arrIndex;
            for (charIndex2; arrIndex2 < testArr.length; charIndex2++){
                if ((testArr[arrIndex2])[charIndex2] === "#"){
                    checkCoords(arrIndex, charIndex, arrIndex2, charIndex2, testArr);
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