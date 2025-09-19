var screen = document.getElementById("screen");
var btns = document.getElementById("buttons");
var buttons = ["C", "CE" , "/" , "x" , 7 , 8 , 9 , "-", 4 , 5 , 6 , "+", 1 , 2 , 3 , "." , 0 ,"="]
var buttonElements = [];
var justCalculated = false;

    // Buttons Loop
for(var i = 0 ; i < buttons.length ; i++){
    var numbers = document.createElement("button");
    numbers.type = "button";
    numbers.textContent = buttons[i];

    // Buttons Assign Class
    if (i === 0 || i === 1) numbers.classList.add("yellow");
    else if (i === 2 || i === 3 || i === 7 || i === 11) numbers.classList.add("operation");
    else if (i === 16) numbers.classList.add("grow");
    else if ( i === 17) numbers.classList.add("green");

    

    // Buttons Click Function
    numbers.addEventListener("click" , function () {
        var operate = this.textContent;
        if (justCalculated && /^[0-9]$/.test(operate)) {
            screen.value = "";
            justCalculated = false;
        }

        if (operate === "C") {
            screen.value = "";
            justCalculated = false;

        }else if(operate === "CE"){
            screen.value = screen.value.slice(0, -1);

        }else if(operate === "="){
            var equal = screen.value.replace(/\b0+(\d)/g, "$1");
            var result = eval(equal)
            if (result === Infinity || result === -Infinity || isNaN(result)){
                screen.value = "Error";
            }else {
                screen.value = result;
            }
            justCalculated = true;
        }else {
            var validOperators = function (operators) { 
                return operators === "+" || operators === "-" || operators === "x" || operators === "/";
            }
            var removeLast = screen.value.slice(-1);

            if (screen.value === "" &&  operate === "/" ) return; 

            if (operate === "x") {
                if (screen.value === "" && operate === "x" ) return;
            else operate = "*";              
            }

            if (validOperators(operate) && validOperators(removeLast)) {
                screen.value = screen.value.slice(0, -1) + operate; 
                justCalculated = false;
                return;
            }

            if (operate === ".") {
                var comma = screen.value.split(/[-+*/]/).pop(); 
                if (comma.indexOf(".") !== -1) return;
            }
            
            screen.value += operate;
            if (validOperators(operate)) justCalculated = false;
        }
        
    });

    btns.appendChild(numbers);
    buttonElements.push(numbers);
}

    // Keyboard Writing Function
document.addEventListener("keydown", function (event) {
    var key = event.key;
    
    if (key === "Enter") {
        var equalBtn = buttonElements.find(btn => btn.textContent === "=");  
        if (equalBtn) equalBtn.click();
        return;
    }

    if (key === "Backspace") {
        var ceBtn = buttonElements.find(btn => btn.textContent === "CE");
        if (ceBtn) ceBtn.click();
        return;
    }

    if (key === "Delete") {
        var cBtn = buttonElements.find(btn => btn.textContent === "C");
        if (cBtn) cBtn.click();
        return;
    }

    if (key === "*") {
        var multiply = buttonElements.find(btn => btn.textContent === "x");
        if (multiply) multiply.click();
        return;
    }

    var match = buttonElements.find(btn => btn.textContent == key);
    if (match) match.click();
});