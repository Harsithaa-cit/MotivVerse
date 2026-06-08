let time = 25 * 60;

let timer = document.getElementById("timer");

let startBtn = document.getElementById("start-btn");

let resetBtn = document.getElementById("reset-btn");

let interval;

startBtn.addEventListener("click", function(){

    clearInterval(interval);

    interval = setInterval(function(){

        let minutes = Math.floor(time / 60);

        let seconds = time % 60;

        if(seconds < 10){
            seconds = "0" + seconds;
        }

        timer.innerText = minutes + ":" + seconds;

        time--;

        if(time < 0){

            clearInterval(interval);

            timer.innerText = "Time's Up!";
        }

    },1000);

});

resetBtn.addEventListener("click", function(){

    clearInterval(interval);

    time = 25 * 60;

    timer.innerText = "25:00";

});