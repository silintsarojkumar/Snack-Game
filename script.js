const board = document.querySelector('.board');
const startButton = document.querySelector(".btn-start")
const modal = document.querySelector(".modal")
const startGameModal = document.querySelector('.start-game')
const gameOverModal =  document.querySelector('.game-over')
const restartBtn = document.querySelector('.btn-restart');
const blockHeight = 50;
const blockWidth =50;
let score = document.querySelector('#score')
let scr = 0;
let high_score = document.querySelector("#high-score");
let hig_scr = localStorage.getItem['highScore']||0;
high_score.innerText=hig_scr
high_score.innerText = localStorage.getItem("highScore") || 0;

let time = document.querySelector("#Time")
let seconds = 0


setInterval(()=>{
    seconds++;
    time.innerText = seconds;
    
},1000)



const cols = Math.floor(board.clientWidth/blockWidth);
const rows  = Math.floor(board.clientHeight/blockHeight);

const blocks = []
let snack = [{
    x:1,y:3
}]

let food = {x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}

let direction = 'right'

for (let row = 0;row<rows;row++){
    for(let col = 0; col<cols;col++){
        const block = document.createElement('div');
        
        block.classList.add('block');
        board.appendChild(block);
        block.innerText= `${row},${col}`
        blocks[`${row}-${col}`] = block;

    }
}

function render(){
        let head = null

        blocks[`${food.x}-${food.y}`].classList.add('food')
    if(direction==='left'){
        head = {x:snack[0].x,y:snack[0].y-1}

    } else if (direction==='right'){
        head = {x:snack[0].x,y:snack[0].y+1}

    }else if (direction ==='up'){
        head = {x:snack[0].x-1,y:snack[0].y}
    }else if (direction ==="down"){
        head = {x:snack[0].x+1,y:snack[0].y}
    }


    if(head.x<0||head.x>=rows||head.y<0||head.y>=cols){
        // alert("Game Over")
        modal.style.display="flex"
        startGameModal.style.display = "none"
        gameOverModal.style.display="flex"
        
        return;
    }
if(head.x==food.x&&head.y==food.y){
    blocks[`${food.x}-${food.y}`].classList.remove('food')
    food = {x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
    blocks[`${food.x}-${food.y}`].classList.add('food')
    scr = scr+1
    score.innerText = scr
    hig_scr = localStorage.getItem['highScore']||0;
    hig_scr = Math.max(scr,hig_scr)
    localStorage.setItem("highScore",hig_scr.toString())
    


    snack.unshift(head)
    

}

    snack.forEach(segment=>{
        const block = blocks[`${segment.x}-${segment.y}`]
        if(block){
            block.classList.remove('fill')
        }

    })
    snack.unshift(head)
    snack.pop()
    snack.forEach(segment=>{
        const block = blocks[`${segment.x}-${segment.y}`];
        if (block){
            block.classList.add('fill')
        }
    })

}




startButton.addEventListener("click", () => {
    modal.style.display = "none";

    setInterval(() => {
        render();
    }, 300);
});

restartBtn.addEventListener("click",restartGame)

function restartGame(){
    
    blocks[`${food.x}-${food.y}`].classList.remove('food')
    snack.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
        

    })
    direction="down"
    scr = 0
    score.innerHTML = scr
    seconds = 0
    time.innerText = 0



    

    snack = [{ x:1,y:3}]
    food = {x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
    render()
    
    modal.style.display="none"


}


addEventListener("keydown",(event)=>{
    if(event.key==="ArrowUp"){
        direction="up"
    }else if(event.key==="ArrowDown"){
        direction="down"
    }else if(event.key==="ArrowRight"){
        direction="right"
    }else if(event.key==="ArrowLeft"){
        direction="left"
    }
})




