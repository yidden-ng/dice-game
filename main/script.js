'use strict';



// Selecting elements 
const score0EL = document.querySelector('#score--0');
const score1EL = document.getElementById('score--1');
const current0EL = document.getElementById('current--0');
const current1EL = document.getElementById('current--1');
const diceEL = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const player0EL = document.querySelector('.player--0');
const player1EL = document.querySelector('.player--1');

let score =[0, 0];
score0EL.textContent = 0;
score1EL.textContent = 0;
diceEL.classList.add('hidden');
let currentScore = 0;
let activePlayer = 0;
let playing = true;

//ROLLING DICE FUNCTIONALITY
const switchPlayer = function(){
    document.getElementById(`current--${activePlayer}`).textContent = 0;
        currentScore = 0;
        activePlayer = activePlayer === 0 ? 1 : 0;
        player0EL.classList.toggle('player--active')
        player1EL.classList.toggle('player--active')
}
btnRoll.addEventListener('click', function(){
    if (playing){
    //1. Generating a random dice roll
    const dice = Math.trunc(Math.random() * 6) + 1;
    console.log(dice);
    //2. Display dice
    diceEL.classList.remove('hidden');
    diceEL.src = `dice-${dice}.png`;
    //3. Check for rolled 1: if true, switch to next player
    if (dice !== 1 ){
        //Add dice to current score
        currentScore += dice;
        document.getElementById(`current--${activePlayer}`).textContent = currentScore;
    } else {
        //Switch to next player 
        switchPlayer();
    }}
});

btnHold.addEventListener('click', function(){
   if (playing){
    score[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent = score[activePlayer];
     //activePlayer = activePlayer === 0 ? 1 : 0;
     if (score[activePlayer] >= 20 ){
        playing = false;
        diceEL.classList.add('hidden');
        document.querySelector(`.player--${activePlayer}`).classList.add('player--winner')
        document.querySelector(`.player--${activePlayer}`).classList.remove('player--active')
     } else {
        switchPlayer();
     }
   }
   
});

const init = function(){
    playing = true;
    score =[0, 0];
    currentScore = 0;
    activePlayer = 0;
    activePlayer = 0;
    currentScore = 0;
    score0EL.textContent = 0;
    score1EL.textContent = 0;
    current0EL.textContent = 0;
    current1EL.textContent = 0;
    diceEL.classList.add('hidden');
    player0EL.classList.remove('player--winner')
    player0EL.classList.add('player--active')
    player1EL.classList.remove('player--winner')
    player1EL.classList.remove('player--active')
}
btnNew.addEventListener('click', init)



