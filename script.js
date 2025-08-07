const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const clouds = document.querySelector('.clouds');
const scoreElement = document.getElementById('score');
const gameBoard = document.querySelector('.game-board');
const startButton = document.getElementById('start-button');

let gameStarted = false;
let isGameOver = false; 
let score = 0;
let loop;
let hasScored = false;

const jump = () => {
    if (!isGameOver) {
        mario.classList.add('jump');
        setTimeout(() => {
            mario.classList.remove('jump');
        }, 500);
    }
}

const startGame = () => {
    isGameOver = false;
    gameStarted = true;
    score = 0;
    scoreElement.innerText = score;

    const gameOverImage = document.getElementById('game-over-image');
    if (gameOverImage) {
        gameOverImage.remove();
    }
    
    startButton.style.display = 'none';
    clouds.style.display = 'block';
    pipe.style.display = 'block';
    mario.style.display = 'block';
    scoreElement.style.display = 'block';

    mario.src = './images/mario.gif';
    mario.style.width = '150px';
    mario.style.marginLeft = '0px';
    mario.style.animation = '';
    mario.style.bottom = '0px';

    pipe.style.left = '';
    pipe.style.animation = 'movePipe 1.5s linear infinite';
    clouds.style.animation = 'cloudsMove 20s linear infinite';

    hasScored = false;
    
    loop = setInterval(() => {
        const pipePosition = pipe.offsetLeft;
        const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');
        
        if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {
            endGame(pipePosition, marioPosition);
        }
        
        const marioOffsetLeft = mario.offsetLeft;
        if (pipePosition < marioOffsetLeft && !hasScored) {
            score++;
            scoreElement.innerText = score;
            hasScored = true;
        } else if (pipePosition > marioOffsetLeft) {
            hasScored = false;
        }
    }, 10);
};

const endGame = (pipePosition, marioPosition) => {
    clearInterval(loop);
    isGameOver = true;
    
    pipe.style.animation = 'none';
    pipe.style.left = `${pipePosition}px`;
    mario.style.animation = 'none';
    mario.style.bottom = `${marioPosition}px`;
    mario.src = './images/game-over.png';
    mario.style.width = '75px';
    mario.style.marginLeft = '50px';
    clouds.style.animation = 'none';
    clouds.style.left = `${clouds.offsetLeft}px`;

    const gameOverImage = document.createElement('img');
    gameOverImage.src = './images/gameover.png';
    gameOverImage.id = 'game-over-image';
    gameOverImage.style.position = 'absolute';
    gameOverImage.style.width = '50%';
    gameOverImage.style.top = '50%';
    gameOverImage.style.left = '50%';
    gameOverImage.style.transform = 'translate(-50%, -50%)';
    gameOverImage.style.zIndex = '20';
    
     gameBoard.appendChild(gameOverImage);
};

document.addEventListener('keydown', (event) => {
    if (event.keyCode === 32) {
        if (!gameStarted) {
            startGame();
        } else if (isGameOver) {
            startGame();
        } else {
            jump();
        }
    }
});
window.onload = () => {
    clouds.style.display = 'none';
    pipe.style.display = 'none';
    mario.style.display = 'none';
    scoreElement.style.display = 'none';
    startButton.style.display = 'block';
};