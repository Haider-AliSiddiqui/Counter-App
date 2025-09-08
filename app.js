const h1EL = document.getElementById("h1");
// increment button
let num = 0;
function incrementbtn() {
   let count = ++num;
   h1EL.innerHTML = count;
}
// decrement button
function decrementbtn() {
   if(num > 0) {let count = --num;
   h1EL.innerHTML = count;
   }
}
// reset button
function reset() {
   num = 0;
   h1EL.innerHTML = num;
}


