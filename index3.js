let num1 = 8
let num2 = 2

let res = document.getElementById("res")

function sum(){
    let result = num1 + num2
    res.textContent("Result " + result)
}
function sub(){
    let result = num1 - num2
    res.textContent("Result " + result)
}
function multiply(){
    let result = num1 * num2
    res.textContent("Result " + result)
}
function div(){
    let result = num1 / num2
    res.textContent("Result " + result)
}