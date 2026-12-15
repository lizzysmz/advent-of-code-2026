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
    while (String(currentNumber).includes(A) === true){
        currentNumber = Number(String(currentNumber).replace(String(A), String(B)));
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
    if (currentNumber.length === 1){
        currentNumber = 0;
    }
    else{
    currentNumber = Number(String(currentNumber).slice(0, String(currentNumber).length-1));
    };
    
    return currentNumber
}

function checkIteration(i){
    currentNumber = functionArr[i]();
    if (numberArr.includes(currentNumber) === false){
        numberArr.push(currentNumber)
        totalNumber = totalNumber + currentNumber
    };
}

let stringArr = ['9', '*9', '/2', '1->9', 'oct', 'bksp'];
let currentNumber = 0;
let numberArr = [];
let totalNumber = 0;

let functionArr = [
    () => calculateA(currentNumber, 9),
    () => calculateMultA(currentNumber, 9), 
    () => calculateDivA(currentNumber, 2), 
    () => calculateAtoB(currentNumber, 1, 9), 
    () => calculateOctal(currentNumber), 
    () => calculateBKSP(currentNumber)
];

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

