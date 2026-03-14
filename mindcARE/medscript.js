let breathingInterval;

function startBreathing(){

let text = document.getElementById("breathingText");
let circle = document.querySelector(".breathing-circle");

clearInterval(breathingInterval);

function breathingCycle(){

/* INHALE */
text.innerText = "Inhale";
circle.style.transform = "scale(1.3)";

/* EXHALE after inhale finishes */
setTimeout(()=>{
text.innerText = "Exhale";
circle.style.transform = "scale(1)";
},3000);

}

breathingCycle();

breathingInterval = setInterval(breathingCycle,6000);

}

function resetBreathing(){

clearInterval(breathingInterval);

document.getElementById("breathingText").innerText = "Paused";
document.querySelector(".breathing-circle").style.transform = "scale(1)";

}



/* ------------------ MEDITATION TIMER ------------------ */

let meditationTime = 300;
let meditationTimer;

function setTime(seconds){

meditationTime = seconds;
updateMeditationDisplay();

}

function updateMeditationDisplay(){

let minutes = Math.floor(meditationTime / 60);
let seconds = meditationTime % 60;

document.getElementById("timer").innerText =
minutes + ":" + (seconds < 10 ? "0" + seconds : seconds);

}

function startTimer(){

clearInterval(meditationTimer);

meditationTimer = setInterval(()=>{

if(meditationTime <= 0){

clearInterval(meditationTimer);
alert("Meditation complete 🌿");
return;

}

meditationTime--;
updateMeditationDisplay();

},1000);

}

function resetTimer(){

clearInterval(meditationTimer);

meditationTime = 300;

updateMeditationDisplay();

}



/* ------------------ POMODORO TIMER ------------------ */

let pomodoroTime = 1500;
let pomodoroTimer;

function startPomodoro(){

clearInterval(pomodoroTimer);

pomodoroTimer = setInterval(()=>{

if(pomodoroTime <= 0){

clearInterval(pomodoroTimer);
alert("Great work! Take a 5 minute break 🍵");
return;

}

pomodoroTime--;

let minutes = Math.floor(pomodoroTime / 60);
let seconds = pomodoroTime % 60;

document.getElementById("pomodoro").innerText =
minutes + ":" + (seconds < 10 ? "0" + seconds : seconds);

},1000);

}

function resetPomodoro(){

clearInterval(pomodoroTimer);

pomodoroTime = 1500;

document.getElementById("pomodoro").innerText = "25:00";

}



/* ------------------ MUSIC PLAYER ------------------ */

let music = document.getElementById("music");

function playMusic(){

music.play();

}

function pauseMusic(){

music.pause();

}

function changeVolume(value){

music.volume = value;

}

