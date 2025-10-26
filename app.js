let userscore=0;
let compscore=0;
let userwin="";
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userscorepara=document.querySelector("#user-score");
const compscorepara=document.querySelector("#comp-score");
const gencompchoice=()=>
{
   const options=["rock","paper","scissor"];
   const idx=Math.floor(Math.random()*3);
   return options[idx];
};
const drawgame=()=>{
    msg.innerText="draw";
    msg.style.backgroundColor="blue";
};
const showWinner=(userwin,userChoice,compchoice)=>{
    if(userwin)
    {
       userscore++;
       userscorepara.innerText=userscore;
       msg.innerText="you win! "+"user choice = "+userChoice+", comp choice = "+compchoice;
       msg.style.backgroundColor="green";
    }
    else{
       compscore++;
       compscorepara.innerText=compscore;
       msg.innerText="You lose! "+"user choice = "+userChoice+", comp choice = "+compchoice;
       msg.style.backgroundColor="red";
    }
};
const playgame=(userChoice)=>{
    //generate comp choice
    const compchoice= gencompchoice();
    if(userChoice==compchoice)
    {
        drawgame();
    }
    else{
         userwin=true;
        if(userChoice==="rock")
        {
            userwin=compchoice==="paper"?false:true;
        }
        else if(userChoice==="paper")
        {
            userwin=compchoice==="scissor"?false:true;
        }
        else 
        {
            userwin=compchoice==="rock"?false:true;
        }
        showWinner(userwin,userChoice,compchoice); 
    }
};
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>
    {
        const userChoice=choice.getAttribute("id");
        playgame(userChoice);
    });
});