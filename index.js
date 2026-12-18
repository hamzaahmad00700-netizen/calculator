const display = document.getElementById("display");

function appandToDisplay(input) {
display.value +=input;
}

function clerDisplay(){
display.value = "";
}

function calculate(){
display.value = eval(display.value);
}