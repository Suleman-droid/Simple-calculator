const one = document.getElementById("1");
const two = document.getElementById("2");
const three = document.getElementById("3");
const four = document.getElementById("4");
const five = document.getElementById("5");
const six = document.getElementById("6");
const seven = document.getElementById("7");
const eight = document.getElementById("8");
const nine = document.getElementById("9");
const zero = document.getElementById("0");
const dot = document.getElementById("dot");
const correct = document.getElementById("correct");
const equals = document.getElementById("equals");
const add = document.getElementById("add");
const sub = document.getElementById("sub");
const mul = document.getElementById("mul");
const div = document.getElementById("div");
const mod = document.getElementById("mod");
const sqr = document.getElementById("sqr");
const clearall = document.getElementById("clear");
const display = document.getElementById("display");

let value = "";
let num1;
let num2;

one.onclick = function(){
    value += 1;
    display.textContent = value;
}
two.onclick = function(){
    value += 2;
    display.textContent = value;
}
three.onclick = function(){
    value += 3;
    display.textContent = value;
}
four.onclick = function(){
    value += 4;
    display.textContent = value;
}
five.onclick = function(){
    value += 5;
    display.textContent = value;
}
six.onclick = function(){
    value += 6;
    display.textContent = value;
}
seven.onclick = function(){
    value += 7;
    display.textContent = value;
}
eight.onclick = function(){
    value += 8;
    display.textContent = value;
}
nine.onclick = function(){
    value += 9;
    display.textContent = value;
}
zero.onclick = function(){
    value += 0;
    display.textContent = value;
}
dot.onclick = function(){
    value += ".";
    display.textContent = value;   
}
clearall.onclick = function(){
    value = "";
    display.textContent = value;
}
correct.onclick = function(){
    value = value.slice(0 ,-1);
    display.textContent = value;
}
add.onclick = function(){
    num1 = value;
    num1 = Number(num1);
    value = "";
    display.textContent = value;
    equals.onclick = function(){
    num2 = value;
    value = "";
    num2 = Number(num2);
    value = num1 + num2;
    value = String(value);
    display.textContent = value;
}
}
sub.onclick = function(){
    num1 = value;
    num1 = Number(num1);
    value = "";
    display.textContent = value;
    equals.onclick = function(){
    num2 = value;
    value = "";
    num2 = Number(num2);
    value = num1 - num2;
    value = String(value);
    display.textContent = value;
}
}
div.onclick = function(){
    num1 = value;
    num1 = Number(num1);
    value = "";
    display.textContent = value;
    equals.onclick = function(){
    num2 = value;
    value = "";
    num2 = Number(num2);
    value = num1 / num2;
    value = String(value);
    display.textContent = value;
}
}
mod.onclick = function(){
    num1 = value;
    num1 = Number(num1);
    value = "";
    display.textContent = value;
    equals.onclick = function(){
    num2 = value;
    value = "";
    num2 = Number(num2);
    value = (num1 * num2)/100;
    value = String(value);
    display.textContent = value;
}
}
mul.onclick = function(){
    num1 = value;
    num1 = Number(num1);
    value = "";
    display.textContent = value;
    equals.onclick = function(){
    num2 = value;
    value = "";
    num2 = Number(num2);
    value = num1 * num2;
    value = String(value);
    display.textContent = value;
}
}
sqr.onclick = function(){
    num1 = value;
    num1 = Number(num1);
    value = "";
    value = num1 ** 2;
    equals.onclick = function(){
        value = String(value);
        display.textContent = value;
    }
}


