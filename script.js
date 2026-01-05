const sumbit=document.querySelector("#submit");
let players=[];
let turn=0;//player 1
let boardState=Array(9).fill(null);
const message=document.querySelector(".message");
const cells=document.querySelectorAll(".cell");

const wins=[
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6],
]


function startGame(){
    const p1=document.querySelector("#player-1").value.trim();
    const p2=document.querySelector("#player-2").value.trim();
 if(!p1 || !p2)
 {
    alert("Please enter both players name!")
    return
 }
 players=[p1,p2];
 

 document.querySelector(".userDeatils").style.display="none";
 document.querySelector(".message").style.display="block";
 document.querySelector(".board").style.display="grid";
 message.innerText=`${players[turn]} You Are Up`;

 renderBoard();


}

sumbit.addEventListener('click',startGame);

function renderBoard(){
    cells.forEach((cell)=>{
        cell.addEventListener('click',handleMove);
    })

}
function handleMove(e){
    //console.log(e);
   const id=e.target.id;
   console.log(id);

   let mark=turn===0 ? "X" : "O";
  
   e.target.innerText=mark;
   boardState[id-1]=mark;
   e.target.classList.add("disabled");
   console.log(boardState);
   const winningLine=wins.find(line=> line.every(i=>boardState[i]==mark));
   if(winningLine)
   {
    console.log(winningLine);
    winningLine.forEach(i => {
        document.getElementById(i+1).classList.add("winner");
    })
    message.innerText=`${players[turn]} Congratulations You Won !`;

    cells.forEach((cell)=>{
        cell.classList.add("disabled");
    })
    return;
   }
 turn=1-turn;
  message.innerText=`${players[turn]} You Are Up`;
}
