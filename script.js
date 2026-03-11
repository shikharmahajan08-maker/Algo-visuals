let array = [];
let container = document.getElementById("array");

function generateArray() {

container.innerHTML = "";
array = [];

for(let i=0;i<50;i++){

let value = Math.floor(Math.random()*300)+20;
array.push(value);

let bar = document.createElement("div");
bar.classList.add("bar");
bar.style.height = value + "px";

container.appendChild(bar);
}

}

function sleep(ms){
return new Promise(resolve => setTimeout(resolve,ms));
}

async function bubbleSort(){

let bars = document.getElementsByClassName("bar");

for(let i=0;i<array.length;i++){

for(let j=0;j<array.length-i-1;j++){

bars[j].style.background="red";
bars[j+1].style.background="red";

await sleep(40);

if(array[j] > array[j+1]){

let temp = array[j];
array[j] = array[j+1];
array[j+1] = temp;

bars[j].style.height = array[j]+"px";
bars[j+1].style.height = array[j+1]+"px";

}

bars[j].style.background="#38bdf8";
bars[j+1].style.background="#38bdf8";

}

}

}

async function selectionSort(){

let bars = document.getElementsByClassName("bar");

for(let i=0;i<array.length;i++){

let min = i;

for(let j=i+1;j<array.length;j++){

bars[j].style.background="yellow";
await sleep(30);

if(array[j] < array[min]){
min = j;
}

bars[j].style.background="#38bdf8";

}

let temp = array[i];
array[i] = array[min];
array[min] = temp;

bars[i].style.height = array[i]+"px";
bars[min].style.height = array[min]+"px";

}

}

generateArray();