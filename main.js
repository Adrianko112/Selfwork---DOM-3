let remainigTime=document.querySelector('#remainigTime'); //cattura il tempo rimanente
let countdownInput=document.querySelector('#countdownInput'); //cattura l'imput dell'utente

let startBtn=document.querySelector('#startBtn'); //bottone start
let stopBtn=document.querySelector('#stopBtn'); //bottone stop 
let resetBtn=document.querySelector('#resetBtn'); //bottone reset

let interval;
let counter;
let remainingSecond= 0;


startBtn.addEventListener('click', ()=>{
    clearInterval(interval);
    counter=countdownInput.value; //i secondi scelti dall'utente

    if (remainingSecond!==0) {
        counter=remainingSecond
    }

    interval=setInterval(()=> {
        if (counter<0) {
            clearInterval(interval);
            remainigTime.innerHTML= 'Tempo scaduto'
            
        } else {
            remainigTime.innerHTML=counter;
            counter--
            
        }
    }, 1000);



});

stopBtn.addEventListener('click', ()=>{
    clearInterval(interval)
    remainingSecond=counter
})


resetBtn.addEventListener('click', ()=>{
    countdownInput.value=``
    clearInterval(interval)
    remainigTime.innerHTML=``
})