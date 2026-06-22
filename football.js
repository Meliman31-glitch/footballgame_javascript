const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.querySelector("h2");
const timerText = document.querySelector("h3");

let blueScore = 0;
let redScore = 0;
let timeLeft = 90;

const keys = {};

document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

class Player{
    constructor(x,y,color){
        this.x=x;
        this.y=y;
        this.radius=15;
        this.speed=4;
        this.color=color;
    }

    draw(){
        ctx.beginPath();
        ctx.fillStyle=this.color;
        ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);
        ctx.fill();
    }
}

const teamBlue = [];
const teamRed = [];

for(let i=0;i<5;i++){
    teamBlue.push(new Player(
        150,
        100 + i*90,
        "blue"
    ));

    teamRed.push(new Player(
        850,
        100 + i*90,
        "red"
    ));
}

const ball={
    x:500,
    y:300,
    radius:10,
    vx:0,
    vy:0
};

function drawField(){

    ctx.fillStyle="#2d8f3a";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.strokeStyle="white";
    ctx.lineWidth=4;

    ctx.strokeRect(0,0,canvas.width,canvas.height);

    ctx.beginPath();
    ctx.moveTo(canvas.width/2,0);
    ctx.lineTo(canvas.width/2,canvas.height);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(canvas.width/2,canvas.height/2,70,0,Math.PI*2);
    ctx.stroke();

    ctx.strokeRect(0,220,60,160);
    ctx.strokeRect(940,220,60,160);
}

function drawBall(){
    ctx.beginPath();
    ctx.fillStyle="white";
    ctx.arc(ball.x,ball.y,ball.radius,0,Math.PI*2);
    ctx.fill();
}

function controlPlayer(){

    const p = teamBlue[0];

    if(keys["ArrowUp"]) p.y -= p.speed;
    if(keys["ArrowDown"]) p.y += p.speed;
    if(keys["ArrowLeft"]) p.x -= p.speed;
    if(keys["ArrowRight"]) p.x += p.speed;

    if(keys[" "]){

        let dx = ball.x - p.x;
        let dy = ball.y - p.y;

        let dist = Math.sqrt(dx*dx + dy*dy);

        if(dist < 40){
            ball.vx = dx * 0.3;
            ball.vy = dy * 0.3;
        }
    }
}

function aiPlayers(){

    teamRed.forEach(player=>{

        let dx = ball.x-player.x;
        let dy = ball.y-player.y;

        let dist = Math.sqrt(dx*dx+dy*dy);

        if(dist > 5){
            player.x += dx/dist*2;
            player.y += dy/dist*2;
        }

        if(dist < 30){
            ball.vx = -6;
            ball.vy = (Math.random()-0.5)*4;
        }
    });
}

function ballPhysics(){

    ball.x += ball.vx;
    ball.y += ball.vy;

    ball.vx *= 0.98;
    ball.vy *= 0.98;

    if(ball.y < ball.radius ||
       ball.y > canvas.height-ball.radius){
        ball.vy *= -1;
    }
}

function checkGoals(){

    if(ball.x < 0 &&
       ball.y > 220 &&
       ball.y < 380){

        redScore++;
        resetKickoff();
    }

    if(ball.x > canvas.width &&
       ball.y > 220 &&
       ball.y < 380){

        blueScore++;
        resetKickoff();
    }

    scoreText.textContent =
    `Blue ${blueScore} - ${redScore} Red`;
}

function resetKickoff(){

    ball.x = 500;
    ball.y = 300;
    ball.vx = 0;
    ball.vy = 0;
}

function drawPlayers(){

    teamBlue.forEach(p=>p.draw());
    teamRed.forEach(p=>p.draw());
}

setInterval(()=>{
    if(timeLeft>0){
        timeLeft--;
        timerText.textContent =
        "Time: " + timeLeft;
    }
},1000);

function gameLoop(){

    drawField();

    controlPlayer();
    aiPlayers();
    ballPhysics();
    checkGoals();

    drawPlayers();
    drawBall();

    requestAnimationFrame(gameLoop);
}

gameLoop();
p.x = Math.max(p.radius, Math.min(canvas.width - p.radius, p.x));
p.y = Math.max(p.radius, Math.min(canvas.height - p.radius, p.y));
if (
    (ball.x < ball.radius && (ball.y < 220 || ball.y > 380)) ||
    (ball.x > canvas.width - ball.radius && (ball.y < 220 || ball.y > 380))
){
    ball.vx *= -1;
}
function resetKickoff(){

    ball.x = 500;
    ball.y = 300;
    ball.vx = 0;
    ball.vy = 0;

    teamBlue.forEach((p,i)=>{
        p.x = 150;
        p.y = 100 + i*90;
    });

    teamRed.forEach((p,i)=>{
        p.x = 850;
        p.y = 100 + i*90;
    });
}
if(timeLeft <= 0){
    ctx.fillStyle = "black";
    ctx.font = "50px Arial";
    ctx.fillText("FULL TIME", 350, 300);
    return;
}
for(let i=1;i<teamBlue.length;i++){

    let p = teamBlue[i];

    let dx = ball.x - p.x;
    let dy = ball.y - p.y;
    let dist = Math.sqrt(dx*dx + dy*dy);

    if(dist > 10){
        p.x += dx/dist * 1.5;
        p.y += dy/dist * 1.5;
    }
}