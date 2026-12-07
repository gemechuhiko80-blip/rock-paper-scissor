const choices=['rock', 'paper', 'scissor'];
const playerDisplay=document.getElementById('playerDisplay');
const computerDisplay=document.getElementById('computerDisplay');
const resultDisplay=document.getElementById('resultDisplay');
const gameStatus=document.getElementById('gameStatus');
const roundDisplay=document.getElementById('roundDisplay');
const playAgainButton=document.getElementById('playAgain');
const buttons=document.querySelectorAll('.choices button');
const playerScoreDisplay=document.getElementById('playerScore');
const computerScoreDisplay=document.getElementById('computerScore');
const maxRounds=10;
let playerScore=0;
let computerScore=0;
let roundsPlayed=0;
buttons.forEach(button=>{
    button.addEventListener('click',()=>{
        playGame(button.id);
    });
});
playAgainButton.addEventListener('click',resetGame);

function playGame(playerChoice){
    if(roundsPlayed>=maxRounds){
        return;
    }

    const computerChoice=choices[Math.floor(Math.random()*choices.length)];
    playerDisplay.textContent=`Player: ${playerChoice}`;
    computerDisplay.textContent=`Computer: ${computerChoice}`;
    let result='';
    if(playerChoice===computerChoice){
        result="It's a tie!";
    }
    else {
      switch(playerChoice){
        case 'rock':
          result=(computerChoice==='scissor') ? 'You win!' : 'Computer wins!';
          break;
        case 'paper':
          result=(computerChoice==='rock') ? 'You win!' : 'Computer wins!';
          break;
        case 'scissor':
          result=(computerChoice==='paper') ? 'You win!' : 'Computer wins!';
          break;
      }
    }
    if(result==='You win!'){
      playerScore++;
      playerScoreDisplay.textContent=playerScore;
    }
    else if(result==='Computer wins!'){
      computerScore++;
      computerScoreDisplay.textContent=computerScore;
    }

    roundsPlayed++;
    roundDisplay.textContent=`Round: ${roundsPlayed} / ${maxRounds}`;
    resultDisplay.textContent=result;
    resultDisplay.classList.remove('greenText', 'redText');
    switch(result){
      case "You win!":
        resultDisplay.classList.add('greenText');
        break;
      case "Computer wins!":
        resultDisplay.classList.add('redText');
        break;
      default:
        resultDisplay.classList.remove('greenText', 'redText');
    }

    if(roundsPlayed===maxRounds){
        buttons.forEach(button=>button.disabled=true);
        playAgainButton.hidden=false;
        if(playerScore>computerScore){
            gameStatus.textContent='Game over! You won. Play again?';
        }
        else if(computerScore>playerScore){
            gameStatus.textContent='Game over! The computer won. Play again?';
        }
        else{
            gameStatus.textContent='Game over! The game is a tie. Play again?';
        }
    }
}

function resetGame(){
    playerScore=0;
    computerScore=0;
    roundsPlayed=0;
    playerScoreDisplay.textContent=playerScore;
    computerScoreDisplay.textContent=computerScore;
    roundDisplay.textContent=`Round: 0 / ${maxRounds}`;
    playerDisplay.textContent='Player: ';
    computerDisplay.textContent='Computer: ';
    resultDisplay.textContent='';
    resultDisplay.classList.remove('greenText', 'redText');
    gameStatus.textContent='';
    buttons.forEach(button=>button.disabled=false);
    playAgainButton.hidden=true;
}
