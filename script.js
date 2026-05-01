// script.js

function checkSpeed(){

let speed = parseInt(document.getElementById("speed").value);
let limit = parseInt(document.getElementById("road").value);

let result = document.getElementById("result");
let fine = document.getElementById("fine");
let alarm = document.getElementById("alarm");
let needle = document.getElementById("needle");

if(isNaN(speed)){
    result.innerHTML = "⚠️ Please enter speed";
    result.style.color = "yellow";
    fine.innerHTML = "";
    return;
}

/* Speedometer Needle Movement */
let angle = (speed / 120) * 180 - 90;
needle.style.transform = `rotate(${angle}deg)`;

/* Logic */

if(speed <= limit){

    result.innerHTML = "✅ Safe Speed";
    result.style.color = "lightgreen";
    fine.innerHTML = "No Fine";

}

else if(speed <= limit + 20){

    result.innerHTML = "⚠️ Warning! Reduce Speed";
    result.style.color = "orange";
    fine.innerHTML = "Estimated Fine: ₹500";
    alarm.play();

}

else{

    result.innerHTML = "🚨 Danger! Overspeeding";
    result.style.color = "red";
    fine.innerHTML = "Estimated Fine: ₹1500";
    alarm.play();

}

}