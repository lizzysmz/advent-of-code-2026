import fs from 'fs';

const txt = fs.readFileSync('day-3-data.txt', 'utf8');
const dataArr = txt.trim().split(/\r?\n/).map(string => string);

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

for (let arrIndex = 0; arrIndex < dataArr.length; arrIndex++){
    for (let charIndex =0; charIndex < dataArr[arrIndex].length; charIndex++){
        if ((dataArr[arrIndex])[charIndex] === "#"){
            let charIndex2 = charIndex+1;
            let arrIndex2 = arrIndex;
            for (charIndex2; arrIndex2 < dataArr.length; charIndex2++){
                if ((dataArr[arrIndex2])[charIndex2] === "#"){
                    checkCoords(arrIndex, charIndex, arrIndex2, charIndex2, dataArr);
                };
                if (charIndex2 === dataArr[arrIndex2].length){
                    arrIndex2++;
                    charIndex2 = -1;
                };
            };
        };
    };
};

console.log(squareNumber);