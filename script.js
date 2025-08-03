//Now first of all selecting the body and the h3 since we will need to deal with them 


const body = document.querySelector('body')

const clockHeader = document.querySelector('#clock')


//Creating an array of colors for transitionin
const colors = ["#27343dff" , "#254040ff" , "#010203" , "#1B1B1B" , "#352828ff"];
let curretIndex = 0;


//Using the setInterval method to run a function that not only changes the background color but also updates the time every single second.


setInterval(function(){
    //Changing the background color
    body.style.backgroundColor = colors[curretIndex];
    curretIndex = (curretIndex + 1) % colors.length;

    //Also changing the time slot 

    let currentTimer = new Date();
    clockHeader.innerHTML = currentTimer.toLocaleTimeString();

},1000);
