// Basic JavaScript Exercises
// Student: Alex

// Simple Functions - increment and decrement counter
function tickUp() {
    let counterElement = document.getElementById("counter");
    let currentValue = parseInt(counterElement.innerText);
    counterElement.innerText = currentValue + 1;
}

function tickDown() {
    let counterElement = document.getElementById("counter");
    let currentValue = parseInt(counterElement.innerText);
    counterElement.innerText = currentValue - 1;
}

// Simple For Loop - display numbers from 0 to counter value
function runForLoop() {
    let counterValue = parseInt(document.getElementById("counter").innerText);
    let resultElement = document.getElementById("forLoopResult");
    let result = "";
    
    for (let i = 0; i <= counterValue; i++) {
        result += i + " ";
    }
    
    resultElement.innerText = result;
}

// Repetition with Condition - show odd numbers from 1 to counter
function showOddNumbers() {
    let counterValue = parseInt(document.getElementById("counter").innerText);
    let resultElement = document.getElementById("oddNumberResult");
    let result = "";
    
    for (let i = 1; i <= counterValue; i++) {
        if (i % 2 !== 0) {
            result += i + " ";
        }
    }
    
    resultElement.innerText = result;
}

// Arrays - create array of multiples of 5 in reverse order
function addMultiplesToArray() {
    let counterValue = parseInt(document.getElementById("counter").innerText);
    let multiplesArray = [];
    
    // Add multiples of 5 to array in reverse order
    for (let i = counterValue; i >= 5; i--) {
        if (i % 5 === 0) {
            multiplesArray.push(i);
        }
    }
    
    // Print the array itself to console
    console.log(multiplesArray);
}

// Objects and Form Fields - print car object from form data
function printCarObject() {
    let carType = document.getElementById("carType").value;
    let carMPG = document.getElementById("carMPG").value;
    let carColor = document.getElementById("carColor").value;
    
    let carObject = {
        cType: carType,
        cMPG: carMPG,
        cColor: carColor
    };
    
    console.log(carObject);
}

// Objects and Form Fields pt. 2 - load car data into form
function loadCar(carNumber) {
    let car;
    
    if (carNumber === 1) {
        car = carObject1;
    } else if (carNumber === 2) {
        car = carObject2;
    } else if (carNumber === 3) {
        car = carObject3;
    }
    
    document.getElementById("carType").value = car.cType;
    document.getElementById("carMPG").value = car.cMPG;
    document.getElementById("carColor").value = car.cColor;
}

// Changing Styles - change paragraph text color
function changeColor(colorNumber) {
    let paragraph = document.getElementById("styleParagraph");
    
    if (colorNumber === 1) {
        paragraph.style.color = "red";
    } else if (colorNumber === 2) {
        paragraph.style.color = "green";
    } else if (colorNumber === 3) {
        paragraph.style.color = "blue";
    }
}
