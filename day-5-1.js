/* Defining calculation functions */

function calculateA(currentNumber, A){
    return Number(String(currentNumber) + String(A));
};

function calculateMultA(currentNumber, A){
    return currentNumber * A;
}

function calculateDivA(currentNumber, A){
    return parseInt(currentNumber/A);
}

function calculateAtoB(currentNumber, A, B){
    while (String(currentNumber).includes(A)){
        currentNumber = Number(String(currentNumber).replace(A, B));
    };
    return currentNumber;
}

function calculateOctal(currentNumber){
    let divResult = currentNumber;
    let remainder = currentNumber;
    let newNumber = "";
    while (divResult > 0){
        remainder = divResult % 8;
        divResult = parseInt(divResult/8);
        
        newNumber = String(remainder) + newNumber;
    }
    return(Number(newNumber));
}

function calculateBKSP(currentNumber){
    if (String(currentNumber).length === 1){
        currentNumber = 0;
    }
    else{
    currentNumber = Number(String(currentNumber).slice(0, String(currentNumber).length-1));
    };
    
    return currentNumber
}

/* Defining function to check each iteration */

function checkIteration(i){
    currentNumber = functionArr[i]();
    if (numberArr.includes(currentNumber) === false){
        numberArr.push(currentNumber)
        totalNumber = totalNumber + currentNumber
    };
}

let currentNumber = 0;
let numberArr = [];
let totalNumber = 0;

/* Creating an array of functions from the puzzle data */

import fs from 'fs';

const txt = fs.readFileSync('day-5-data.txt', 'utf8');
let txtArr = String(txt).split(" ");
let functionArr =[];

for (let i =0; i < txtArr.length; i++){
    
    if (txtArr[i].length === 3){
        functionArr.push(() => calculateA(currentNumber, Number(txtArr[i][1])))
    }
    else if (txtArr[i].includes('*')){
        functionArr.push(() => calculateMultA(currentNumber, Number(txtArr[i][2])))
        
    }
    else if (txtArr[i].includes('/')){
        functionArr.push(() => calculateDivA(currentNumber, Number(txtArr[i][2])))
        
    }
    else if (txtArr[i].includes('>')){
        functionArr.push(() => calculateAtoB(currentNumber, Number(txtArr[i][1]), Number(txtArr[i][4])))
    }
    else if (txtArr[i] === '[oct]'){
        functionArr.push(() => calculateOctal(currentNumber))
    }
    else if (txtArr[i] === '[bksp]'){
        functionArr.push(() => calculateBKSP(currentNumber))
    }
};


/* Running the iterations to find the puzzle answer */

for (let i= 0; i < functionArr.length; i++){
    currentNumber = 0;
    checkIteration(i);
    let currentNumber1 = currentNumber;

    for (let i= 0; i < functionArr.length; i++){
        currentNumber = currentNumber1;
        checkIteration(i);
        let currentNumber2 = currentNumber;

        for (let i= 0; i < functionArr.length; i++){
            currentNumber = currentNumber2;
            checkIteration(i);
        };
    };
};

console.log(totalNumber);