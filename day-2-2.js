import fs from 'fs';

const txtFile = fs.readFileSync('day-2-data.txt', 'utf-8');

let dataArr = txtFile.trim().split("").map(letter => letter);

for (let index=0; index < dataArr.length; index++){
    switch (dataArr[index]){
        case 'r':
            dataArr[index] = 7;
            break;
        case 'o':
            dataArr[index] = 2;
            break;
        case 'y':
            dataArr[index] = 3;
            break;
        case 'g':
            dataArr[index] = 4;
            break;
        case 'b':
            dataArr[index] = 5;
            break;
        case 'v':
            dataArr[index] = 6;
            break;
    }
};

let sortedDataArr = dataArr.sort(function(a,b){return b-a});

for (let i=0; i < sortedDataArr.length; i++){
    if (sortedDataArr[i] === 7){
        sortedDataArr[i] = 1;
    };
};

let prevNum = 1;
let distance = 0;
let totalDist = 0;

for (const currentNum of sortedDataArr){
    distance = currentNum - prevNum;
    if (distance < 1){
        distance = distance + 6;
    };
    totalDist = totalDist + distance;
    distance = 0;
    prevNum = currentNum;
};

console.log(totalDist)