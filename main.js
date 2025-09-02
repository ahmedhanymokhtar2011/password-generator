//start code

let btnEl = document.querySelector(".generate");
let serialEl = document.querySelector(".serial");

btnEl.onclick = function () {
    let characters = "asdfghjkl;'\\zxcvbnm,./qwertyuiop[]1234567890!@#$%^&**()ASDFGHJKL;'ZXCVBNMQWERTYUIOP";
    let chartsCount = 10;
    let serial = "";
    for (let i = 0; i < chartsCount; i++) {
        serial += characters[Math.floor(Math.random()*characters.length)];
    }
    serialEl.innerHTML=serial
}