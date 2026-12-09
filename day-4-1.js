import fs from 'fs';
const txt = fs.readFileSync('day-4-data.txt', 'utf8')
const stringArr = txt.trim().split(/\r?\n/).map(string => string);

let totalInstructions = 0;

function identifyCharIndex(string){
    let charIndexArr = [];
    for (let index = 0; index < string.length; index++){
        if (string[index] != '?'){
            charIndexArr.push(index);
        };
    };
    return charIndexArr;
};

function checkPosition(string, modNum){
    const charIndexArr = identifyCharIndex(string);
    let sequenceFound = true;
    for (let index = 0; index < charIndexArr.length; index++){
        let sequenceNum = charIndexArr[index] % modNum;
        let iterNum = (charIndexArr[index] - sequenceNum)/modNum;
        
        for (let i=0; i < iterNum; i++){
            let testIndex = sequenceNum + (i * modNum);
            if (string[testIndex] != '?'){
                if (string[charIndexArr[index]] != string[testIndex]){
                    sequenceFound = false;
                    break;
                };
            };
        };
    };
    return sequenceFound;
};

function findSequenceLength(string){
    let sequenceFound = false;
    let sequenceLength = 1;
    while (sequenceFound === false){
        sequenceFound = checkPosition(string, sequenceLength);
        if (sequenceFound === false){
            sequenceLength++;
        };
    };
    return sequenceLength;
};

for (let i of stringArr){
    totalInstructions = totalInstructions + findSequenceLength(i);
};

console.log(totalInstructions);