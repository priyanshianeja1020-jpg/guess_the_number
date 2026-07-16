let random=Math.floor(Math.random()*100)+1;
let number=document.getElementById("guess");
let check=document.getElementById("check");
let chance=0;
let highscore=localStorage.getItem("highscore") ;
document.getElementById("highscore").innerHTML=`High Score:<span style="color:#ffd700;">${highscore}</span>`;
let newg=document.querySelector(".newgame");

const compare=()=>{
    let guess=Number(number.value);
    if(guess===random){
        document.querySelector(".lower").innerHTML=" ";
        document.querySelector(".higher").innerHTML=" ";
        document.getElementById("winner").innerHTML="WOWW! YOU GUESSED THE RIGHT NUMBER";
        document.querySelector(".chance").innerHTML=`Chances:<span style="color:#ffd700;">${chance}</span>`;
        if(chance < highscore){
            highscore=chance;
            document.getElementById("highscore").innerHTML=`High Score:<span style="color:#ffd700;">${highscore}</span>`;
            localStorage.setItem("highscore",highscore);
        }
        chance=0;
        check.disabled=true;
    }
    else if(guess>random){
        document.getElementById("guess").value="";
        document.querySelector(".higher").innerHTML=" ";
        document.querySelector(".lower").innerHTML=`<img src="downward.jpg" height="220px" width="220px" ><br> LOWER`;
        setTimeout(()=>document.querySelector(".lower").innerHTML="",600);
        chance=chance+1;
        document.querySelector(".chance").innerHTML=`Chances:<span style="color:#ffd700;">${chance}</span>`;
    }
    else{
        document.getElementById("guess").value="";
        document.querySelector(".lower").innerHTML=" ";
        document.querySelector(".higher").innerHTML=`<img src="upward.jpg" height="220px" width="220px" ><br> HIGHER`;
        setTimeout(()=>document.querySelector(".higher").innerHTML="",600);
        chance=chance+1;
        document.querySelector(".chance").innerHTML=`Chances:<span style="color:#ffd700;">${chance}</span>`;
    }
}

check.addEventListener("click",compare);


const game=()=>{
    random=Math.floor(Math.random()*100)+1;
    chance=0;
    check.disabled=false;
    number.value="";
    document.querySelector(".chance").innerHTML = `Chances:${chance}`;
    document.getElementById("winner").innerHTML="";
    document.querySelector(".lower").innerHTML=" ";
    document.querySelector(".higher").innerHTML=" ";
}

newg.addEventListener("click",game);





