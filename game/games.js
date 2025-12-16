let score = JSON.parse(localStorage.getItem('score')) || {
    wins:0,
    losses:0,
    ties:0
};

updateScoreElement();


const button_rock = document.querySelector('#btnr');
const button_paper = document.querySelector('#btnp');
const button_scissors = document.querySelector('#btns');
const result1 = document.querySelector('#results1');
const reset_button = document.querySelector('.reset-button');
const autoplay = document.querySelector('.autoplay');


button_rock.addEventListener('click', () => {
  playMove('rock');
});

button_paper.addEventListener('click', () => {
  playMove('paper');
});

button_scissors.addEventListener('click', () => {
  playMove('scissors');
});

reset_button.addEventListener('click', () => {
    reset()
});
autoplay.addEventListener('click', () => {
    autoPlay();
});


function playMove(playerMove){
    const computerMove = pickcomputerMove();
    let result = '';

    if(playerMove === 'rock'){
        if(computerMove === 'rock'){
            result = 'You tie';
        }else if(computerMove ==='paper'){
            result = 'You lose';
        }else if(computerMove === 'scissors'){
            result = 'You win';
        }
    }else if(playerMove === 'paper'){
        if(computerMove === 'rock'){
            result = 'You win';
        }else if(computerMove ==='paper'){
            result = 'You tie';
        }else if(computerMove === 'scissors'){
            result = 'You lose';
        }
    }else if(playerMove === 'scissors'){
        if(computerMove === 'rock'){
            result = 'You lose';
        }else if(computerMove ==='paper'){
            result = 'You win';
        }else if(computerMove === 'scissors'){
            result = 'You tie';
        }
    }

    if(result === 'You win'){
        score.wins += 1;
    }else if(result ==='You tie'){
        score.ties += 1;
    }else if(result === 'You lose'){
        score.losses += 1;
    }

    localStorage.setItem('score', JSON.stringify(score));
    updateScoreElement()
    result1.innerHTML = result;
    
   document.querySelector('#pick').innerHTML = `
  You <img src="games_images/${playerMove}-emoji.png"/>
  Computer <img src="games_images/${computerMove}-emoji.png"/>
`;

}

function updateScoreElement() {
  document.querySelector('#score1')
    .innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

function pickcomputerMove(){
    let computerMove = '';
    let randomNumber = Math.random();

    if(randomNumber >= 0 && randomNumber < 1/3){
        computerMove = 'rock';
    }else if(randomNumber >= 1/3 && randomNumber < 2/3){
        computerMove = 'paper';
    }else if(randomNumber >= 2/3 && randomNumber < 3/3){
        computerMove = 'scissors';
    }

    return computerMove;
}

function reset(){
    score = {wins:0, losses:0, ties:0};

    localStorage.setItem('score', JSON.stringify(score));
    updateScoreElement();
    result1.innerHTML = 'Score reset!';
    document.querySelector('#pick').innerHTML = '';
}

let isAutoPlay = false;
let intervalId;
function autoPlay(){
    if(!isAutoPlay){
        intervalId = setInterval(()=> {
            const playerMove = pickcomputerMove();
            playMove(playerMove);
            autoplay.innerText = "Stop"
        }, 1000)
        isAutoPlay = true;

    }else{
        clearInterval(intervalId);
        isAutoPlay = false;
        autoplay.innerText = "Auto Play";
        }
}