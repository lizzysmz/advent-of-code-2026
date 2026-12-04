import fs from 'fs';

const txt = fs.readFileSync('day-3-data.txt', 'utf8');
const dataArr = txt.trim().split(/\r?\n/).map(string => string);

let squareNumber = 0;

for (let arrIndex = 0; arrIndex < dataArr.length; arrIndex++){
    for (let charIndex =0; charIndex < dataArr[arrIndex].length; charIndex++){
        if ((dataArr[arrIndex])[charIndex] === "#"){  
            let charIndex2 = charIndex+1;
            for (charIndex2; charIndex2 < dataArr[arrIndex].length; charIndex2++){
                if ((dataArr[arrIndex])[charIndex2] === "#"){
                    let arrIndex2 = arrIndex + charIndex2 - charIndex;
                    if ((arrIndex2< dataArr.length) && ((dataArr[arrIndex2])[charIndex] === "#") && ((dataArr[arrIndex2])[charIndex2] === "#")){
                        squareNumber++;
                    };
                };  
            };
        };
    };
};

console.log(squareNumber);