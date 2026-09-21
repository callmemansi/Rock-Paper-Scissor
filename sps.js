let userscore = 0;
let compscore = 0;

//get user choice
const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userScore = document.querySelector("#user-score");
const compScore = document.querySelector("#computer-score");


const gencompchoice = () => {
    const options = ["rock", "paper", "scissors"]; //array
    const randomidx = Math.floor(Math.random() * 3);
    return options[randomidx];
};

const draw = () => {
    console.log("game was draw.");
    msg.innerText = "Game was Draw. Play again.";
    msg.style.backgroundColor = "#5780af"
}

const showwinner = (userwin, userchoice, compchoice) => {
    if (userwin) {
        userscore++;
        userScore.innerText = userscore;
        msg.innerText = `You win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = "green";
    } compscore;
    msg.innerText = `You lose. ${compchoice} beats your ${userchoice}`;
    msg.style.backgroundColor = "red";
};


const playGame = (userchoice) => {
    //generate computer choice
    const compchoice = gencompchoice();

    if (userchoice === compchoice) {
        draw();
    }
    else {
        let userwin = true;
        if (userchoice === "rock") {
            //scissors, paper
            userwin = compchoice === "paper" ? false : true;
        }
        else if (userchoice === "paper") {
            //rock, scissors
            userwin = compchoice === "scissors" ? false : true;
        }
        else {
            //rock ,paper
            userwin = compchoice === "rock" ? false : true;
        }
        showwinner(userwin, userchoice, compchoice);
    }
};



choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    });
});