//All variables you will need in a function should be 
//declared "outside" of the function
//It won't work if you declare them inside the function

let buttonColors = ["red", "blue", "green", "yellow"];
let gamePattern = [];
let userClickedPattern = [];
let level = 0;

function nextSequence() {
  let randomNumber = Math.floor(Math.random() * 4);
  let randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);
    let selectedButton = $("#" + randomChosenColor);
    selectedButton
    .fadeOut(100)
    .fadeIn(100)
    .fadeOut(100)
    .fadeIn(100);

    playSound(randomChosenColor);
    animatePress(randomChosenColor);

    level++;
    $("#level-title").text("Level " + level);

    //new Audio("sounds/" + randomChosenColor + ".mp3").play();
    //use this instead of switch case, only works when the file names are exactly the same as the color names
}

//NB: you can't use anything you used inside a fuction outside of the function, it won't work

$(".btn").on("click", function() { //used btn class to select all buttons
    //# + randomChosenColor only works in the function bc randomChosenColor is defined in the function
   
        let userChosenColor = $(this).attr("id");
        userClickedPattern.push(userChosenColor);
        playSound(userChosenColor);
        animatePress(userChosenColor);
        checkAnswer(userClickedPattern.length - 1); //-1 bc arrays start at 0
})

function playSound(name) {
    switch (name) {   
        case "red":
        let redSound = new Audio("sounds/red.mp3");
        redSound.play();
        break;

        case "blue":
        let blueSound = new Audio("sounds/blue.mp3");
        blueSound.play();
        break;

        case "green":
        new Audio("sounds/green.mp3").play();
        break;

        case "yellow":
        new Audio("sounds/yellow.mp3").play();
        break;

    }

}


function animatePress(currentColor) {
    $("#" + currentColor).addClass("pressed");
    setTimeout(function() {
        $("#" + currentColor).removeClass("pressed");
    }, 100);
}

//everything below is to call a function (nextSequence) 
// only once when a key is pressed to start the game 
// and the function won't work again till the game is restarted again

let gameStarted = false;


$("body").on("keydown", function (event) {
    let keypressed = event.key;
    console.log(keypressed);
    
    if (!gameStarted) {
    gameStarted = true;
    nextSequence();
     if (gameStarted == true) {
    $("#level-title").text("Level " + level);
 }   
}
 
}); //This is for web browsers 

$(document).on("touchstart", function() {
    if (!gameStarted) {
    gameStarted = true;
    nextSequence();
     if (gameStarted == true) {
    $("#level-title").text("Level " + level);
 }   
}}); //This is for mobile devices


//Alternative way to start the game on both desktop and mobile
{
// Function to handle game start logic
//function startGame() {
//  if (!gameStarted) {
//    gameStarted = true;
//    nextSequence();
//    $("#level-title").text("Level " + level);
//  }
//}

// Listen for Keyboard presses (Desktop)
//$(document).keypress(function() {
//  startGame();
//});

// Listen for Touches (Mobile)
//$(document).on("touchstart", function() {
//  startGame();
//});
}

function checkAnswer(currentLevel) {
    // 1. Check if the most recent click was correct
    // checks if the sequence the user  clicked on is the same as the sequence the gamepattern has 
    if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
        console.log("success");

        // 2. Check if the user has finished their entire sequence
        if (userClickedPattern.length === gamePattern.length) {
            // 3. Wait 1000ms, then start the next level
            setTimeout(function() {
                nextSequence();
                // Crucial: Empty the user pattern so they start fresh for the new level
                userClickedPattern = []; 
            }, 1000);
        }
    } else if (userClickedPattern[currentLevel] !== gamePattern[currentLevel]) {
        let wrongSound = new Audio("sounds/wrong.mp3");
        wrongSound.play();

        $("body").addClass("game-over");
        setTimeout(function() {
            $("body").removeClass("game-over");
        }, 200);

        $("#level-title").text("Game Over, Press Any Key to Restart");
        
        resetGameStartOver();
    }
}

//Explaining the code like you are a baby
//Imagine you are playing with building blocks.
//The Comparison (if (userClickedPattern[currentLevel] === gamePattern[currentLevel])):
//I show you a Red block. You pick up a Red block.
//This line is me checking: "Did the baby pick the same color I just showed them?"
//If yes, I say "Good job!" (Success).
//The Length Check (if (userClickedPattern.length === gamePattern.length)):
//Now, imagine I showed you a pattern of three blocks: Red, Blue, Green.
//You picked Red (Success!). But you aren't done yet.
//This line asks: "Did the baby finish the whole line of blocks, or are they still working on it?"
//If you only picked Red, you aren't done. If you picked all three, I cheer!
//The Reset (userClickedPattern = [];):
//Now that you finished the level, I take your blocks away and give you an empty tray.
//This is so that in the next round, you can start from the very first block again without getting confused by the old ones.
//When will you use this as a Professional?



//In a job, you won't always be making games, but you will use this exact logic in these scenarios:

//1. Form Validation (Shopping Checkouts)
//When a user is filling out a long form (Name -> Email -> Credit Card):
//The Logic: You check if the Email is valid (checkAnswer).
//The Check: You check if they have filled out every required box (length check).
//The Action: Only after the "length" is correct do you let them click "Buy Now."
//2. Security Passwords & MFA
//Think about when you log into a bank app and it sends you a 6-digit code.
//The Logic: Every time you type a number, the app checks if that single number is right.
//The Check: It waits until the length of what you typed is exactly 6.
//The Action: Once you hit the 6th number, it automatically submits the code to log you in.
//3. Uploading Multiple Files
//If you are building a site like Google Drive or Dropbox:
//The Logic: The user starts uploading 10 photos.
//The Check: You keep track of how many are finished.
//The Action: if (uploadedImages.length === totalImages), you show a message saying "All files uploaded successfully!"
//4. Interactive Tutorials
//If you get a job at a company like Slack or Spotify, they have "Onboarding Tours" (those little bubbles that show you how to use the app).
//The Logic: The app waits for you to click a specific button.
//The Check: Once you finish all 5 steps of the tutorial.
//The Action: It clears the bubbles (userClickedPattern = []) and lets you use the app normally.
//Summary: Professionally, this is called State Management. You are teaching the computer to "remember" what has happened so far and "decide" what should happen next. This is the heart of all modern software.




//below, we will reset all the variables to start the game over again
//To reset a variable and an Array, we set them back to their initial values
//I.e the value they had when the game first started

function resetGameStartOver () {
    level = 0; //resetting a variable
    gameStarted = false; //so that when a key is pressed again, the game starts over
    gamePattern = [];   //resetting an array
    userClickedPattern = []; //resetting an array
 
}