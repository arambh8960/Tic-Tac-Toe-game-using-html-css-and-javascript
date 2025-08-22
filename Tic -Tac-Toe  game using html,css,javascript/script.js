let boxes=document.querySelectorAll(".box");
let resetBtn=document.getElementById("reset-btn");
let newGameBtn=document.getElementById("new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.getElementById("msg");

let turnO=true;//true means O's turn, false means X's turn
const winPatterns=[
     [0, 1, 2],
     [3, 4, 5],
     [6, 7, 8],
     [0, 3, 6],
     [1, 4, 7],
     [2, 5, 8],
     [0, 4, 8],
     [2, 4, 6]
];
const resetGame=()=>{
    turnO=true;
    enableBoxes();
msgContainer.classList.add("hide");
}
boxes.forEach((box)=>{
    box.addEventListener("click", () => {
        
        if(turnO){// If it's O's turn
            box.innerText = "O";
            turnO=false;
        }else{// If it's X's turn
            box.innerText = "X";
            turnO=true;
        }
        box.disabled = true; // Disable the box after clicking
        checkWinner();
    });
});
const disableBoxes=()=>{
    boxes.forEach((box)=>{
        box.disabled=true;
    });
}
const enableBoxes=()=>{
    boxes.forEach((box)=>{
        box.disabled=false;
        box.innerText="";
    });
}


const showWinner=(winner)=>{
    msg.innerText=`Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () => {
    for(let pattern of winPatterns){
        console.log([pattern[0]],[pattern[1]],[pattern[2]]);
        console.log(
            boxes[pattern[0]].innerText, 
            boxes[pattern[1]].innerText, 
            boxes[pattern[2]].innerText
        );
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;    
        let pos3Val  = boxes[pattern[2]].innerText;
        if(pos1Val!="" && pos2Val!=""&& pos3Val!=""){
            if(pos1Val===pos2Val && pos2Val===pos3Val){
                
                showWinner(pos1Val);

            }
        }
}
};
newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);
