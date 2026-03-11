let count = 0 
let saveel = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
function increment(){
    count = count + 1
    countEl.textContent = count
}

function save(){
    saveel.textContent += " " + count + " - "
    count = 0 
    countEl.textContent = count
}

