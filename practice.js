let first = 10
let second = 11
let sum = first + second
let state = false
let isalive = true

if( sum <= 20){
    console.log("Draw card")
}
else if(sum === 21){
    console.log("Congo!")
    state = true
    
}
else{
    console.log("Out of Game")
    isalive = false
}
