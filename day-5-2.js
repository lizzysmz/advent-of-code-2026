// Defining calculation for each button on the microwave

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


// Declaring variables - an array to log each unique number, and a variable to count the sum of each unique number;

let numberArr = [];
let totalNumber = 0;

// Creating an array from the puzzle data, with each button as a string

import fs from 'fs';

const txt = fs.readFileSync('day-5-data.txt', 'utf8');
let txtArr = String(txt).split(" ");


// Creating function to queue a function to run based on the value of the string in the txtArr

let queue = [];

function enqueue(currentNumber, i){
    if (txtArr[i].length === 3){
        queue.push(() => calculateA(currentNumber, Number(txtArr[i][1])))
    }
    else if (txtArr[i].includes('*')){
        queue.push(() => calculateMultA(currentNumber, Number(txtArr[i][2])))
        
    }
    else if (txtArr[i].includes('/')){
        queue.push(() => calculateDivA(currentNumber, Number(txtArr[i][2])))
        
    }
    else if (txtArr[i].includes('>')){
        queue.push(() => calculateAtoB(currentNumber, Number(txtArr[i][1]), Number(txtArr[i][4])))
    }
    else if (txtArr[i] === '[oct]'){
        queue.push(() => calculateOctal(currentNumber))
    }
    else if (txtArr[i] === '[bksp]'){
        queue.push(() => calculateBKSP(currentNumber))
    }
}

// Function to remove the first element in the queue

function dequeue(){
    queue.splice(0, 1)
}

// Function to queue all children of the current node

function enqueueChildren(currentNumber){
    for (let i = 0; i < txtArr.length; i++){
        enqueue(currentNumber, i)
    }
}

// Function to check if the number inputted has already been calculated.
// If it is a new number, it is added to the unique number array, added to the toal number and all children nodes are queued

function checkIteration(currentNumber){
    if (numberArr.includes(currentNumber) === false){
        numberArr.push(currentNumber)
        totalNumber = totalNumber + currentNumber
        enqueueChildren(currentNumber);
    };
}

// Starting the queue with first nodes of each tree

enqueueChildren(0);


// Traversing the tree
// The while loop runs until there is nothing in the queue

while (queue.length > 0){
    // Run the first item in the queue
    let currentNumber = queue[0]();
    // Check if the output of the calculation is more than 5 digits or 0
    if (String(currentNumber).length < 5 && currentNumber != 0){
        // If less than 5 digits and not 0. Function checks if it is a new number, if it is, queues children and adds to total
        checkIteration(currentNumber);
    }
    // Remove item from the queue
    dequeue();
}

console.log(totalNumber);