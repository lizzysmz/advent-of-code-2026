buttonsArray = ['9', '*9', '/2', '1->9', 'oct', 'bksp']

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
    return(newNumber);
}

function bksp(currentNumber){
    if (currentNumber.length === 1){
        currentNumber = 0;
    }
    else{
    currentNumber = Number(String(currentNumber).slice(0, String(currentNumber).length-1));
    };
    
    return currentNumber

    
}
