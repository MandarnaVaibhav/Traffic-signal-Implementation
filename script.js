const redLight = document.getElementById('redLight');
const yellowLight = document.getElementById('yellowLight');
const greenLight = document.getElementById('greenLight');

const redTime = 4000;    
const yellowTime = 2000; 
const greenTime = 4000;

function turnOffAllLights() {
  redLight.classList.remove('red');
  yellowLight.classList.remove('yellow');
  greenLight.classList.remove('green');
}

function turnOnRed() {
  turnOffAllLights();
  redLight.classList.add('red');
  setTimeout(turnOnYellow, redTime); 
}

function turnOnYellow() {
  turnOffAllLights();
  yellowLight.classList.add('yellow');
  setTimeout(turnOnGreen, yellowTime); 
}

function turnOnGreen() {
  turnOffAllLights();
  greenLight.classList.add('green');
  setTimeout(turnOnRed, greenTime); 
}
turnOnRed();
