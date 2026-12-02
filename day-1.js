const fs = require('fs');

const txtFile = fs.readFileSync('day-1-data.txt', 'utf-8');

let dataArr = txtFile.trim().split(/\r?\n/).map(num => parseInt(num, 10));

let sortedArr = dataArr.sort(function(a,b){return a-b})

let prevNum = null;
let totalArr = [];

for (const [index, currentNum] of sortedArr.entries()){
    function returnCurrentNum(num){
    return num === currentNum
    };
 
    if (currentNum != prevNum){
        let currentIndex = index;
        let lastIndex = sortedArr.findLastIndex(returnCurrentNum);
        let totalCount = (lastIndex - currentIndex) + 1;

        totalArr.push([currentNum, totalCount])
    };
 
prevNum = currentNum;
};

let sortedTotalArr = totalArr.sort(function(a,b){return a[1]-b[1]})



console.log((sortedTotalArr[0])[0]*(sortedTotalArr[1])[0]*(sortedTotalArr[2])[0])