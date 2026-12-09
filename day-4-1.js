const stringArr = '??bg?v??';

/*const stringArr =
    ['rgbrgbrgbr',
    '?rv',
    'o??v???y',
    '??bg?v??',
    '??b?????',
    '???']*/


function identifyCharIndex(stringArr){
    let charIndexArr = [];
    for (let index = 0; index < stringArr.length; index++){
        if (stringArr[index] != '?'){
            charIndexArr.push(index);
        };
    };
    return charIndexArr;
};

function checkPosition(stringArr, modNum){
    const charIndexArr = identifyCharIndex(stringArr);
    let sequenceFound = true;
    let iterNum = charIndexArr[0];
    for (let index = 0; index < charIndexArr.length; index++){
        let sequenceNum = charIndexArr[index] % modNum;
        iterNum = (charIndexArr[index] - sequenceNum)/modNum;
        if (stringArr[sequenceNum] != '?'){
            if (stringArr[charIndexArr[index]] != stringArr[sequenceNum]){
                sequenceFound = false;
                break;
            };
        };
        if (iterNum > 1){
            for (let i=1; i < iterNum; i++){
                testIndex = sequenceNum + (i * modNum);
                if (stringArr[testIndex] != '?'){
                    if (stringArr[charIndexArr[index]] != stringArr[testIndex]){
                        sequenceFound = false;
                        break;
                    };
                };
            };
        };
    };
    return sequenceFound;
};

function findSequenceLength(stringArr){
    let sequenceFound = false;
    let sequenceLength = 1;
    while (sequenceFound === false){
        sequenceFound = checkPosition(stringArr, sequenceLength);
        if (sequenceFound === true){
            console.log("Sequence length is " + sequenceLength);
        };
        sequenceLength++;
    };
};

findSequenceLength(stringArr);