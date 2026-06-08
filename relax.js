let breakTime;

const breakTimer =
document.getElementById("break-timer");

const breakStartBtn =
document.getElementById("break-start-btn");

const breakResetBtn =
document.getElementById("break-reset-btn");

const breakSelect =
document.getElementById("break-select");

let breakInterval;

breakStartBtn.addEventListener("click", function(){

    if(!breakTime){

        breakTime =
        breakSelect.value * 60;
    }

    clearInterval(breakInterval);

    breakInterval = setInterval(function(){

        let minutes =
        Math.floor(breakTime / 60);

        let seconds =
        breakTime % 60;

        if(seconds < 10){
            seconds = "0" + seconds;
        }

        breakTimer.innerText =
        minutes + ":" + seconds;

        breakTime--;

        if(breakTime < 0){

            clearInterval(breakInterval);

            breakTimer.innerText =
            "Break Over!";

            const audio = new Audio(
            'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3'
            );

            audio.play();

        }

    },1000);

});

breakResetBtn.addEventListener("click", function(){

    clearInterval(breakInterval);

    breakTime = null;

    breakTimer.innerText = "05:00";

});