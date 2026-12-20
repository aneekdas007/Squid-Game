// Game variables
const winThreshold = 15;
const loseThreshold = 83;
startPos = (winThreshold + loseThreshold)/2;
let ropePosition = startPos; // Start at the middle (50%)
let playerStrength = 0, forceDifference = 0;
let aiStrength = 0;
let aiBaseSpeed = 0.9; // Balanced AI speed
let gameActive = true;
let greenZoneInterval; // Store interval ID for green patch movement
var pointerUp = false;

// Pulling multipliers (Balanced)
const playerPullSpeed = 6.0;
const aiPullSpeedRed = 2.8;
const aiPullSpeedGreen = 2.2;

const pointer = document.querySelector(".pointer");
let pointerSpeed = 9;
let pointerPosition = 250;

const greenZone = document.querySelector(".green-zone");
var blueImg = document.getElementsByClassName('blueImg');
var redImg = document.getElementsByClassName('redImg');
let timer, time = 60;

function imgSrc(img){
	return 'images/'+img+'.png';
}

// Green Zone mechanics (Stops when game ends)
function moveGreenZone() {
	if (!gameActive) return; // Stop movement if game ended
	let randomPosition;
	if (pointerUp) {
		randomPosition = getRandInt(20,110);
	}
	else{
		randomPosition = getRandInt(110,200);
	}
	pointerUp = !pointerUp;
	greenZone.style.top = `${randomPosition}px`;
	greenZone.style.height = "75px";
}

start.onclick = function(){
	start.classList.add('invisible');
	// Start green zone movement
	moveGreenZone();
	greenZoneInterval = setInterval(moveGreenZone, 1500);

	document.addEventListener("keydown", (event) => {
		if (event.key.toLowerCase() === "a" && gameActive) {
			pointerPosition -= 15;
			if (pointerPosition < 0) pointerPosition = 0;
			updatePointer();
		}
	});

	// Pointer falls automatically (smooth movement)
	setInterval(() => {
		if (gameActive) {
			pointerPosition += pointerSpeed;
			if (pointerPosition > 280) pointerPosition = 280;
			updatePointer();
			updateGame();
		}
	}, 60);

	startTimer();
	var imgUpdate = setInterval(function(){
		updateImgs(forceDifference);
		if (!gameActive) {
			clearInterval(imgUpdate);
		}
	},500);
};

function updatePointer() {
	pointer.style.top = `${pointerPosition}px`;
}

function getRandInt(min, max){
	return Math.floor(Math.random()*(max - min + 1) + min);
}

function updateImgs(diff){
	if (!gameActive) {
		return;
	}
	if (diff > 0) {
		for(var i=0; i<blueImg.length; i++){
			blueImg[i].src = imgSrc('b'+getRandInt(1,2));
			redImg[i].src = imgSrc('r'+getRandInt(3,4));
		}
	}
	if (diff < 0) {
		for(var i=0; i<blueImg.length; i++){
			blueImg[i].src = imgSrc('b'+getRandInt(3,4));
			redImg[i].src = imgSrc('r'+getRandInt(1,2));
		}
	}
}

// Check if pointer is in the green zone
function isPointerInGreen() {
	let greenZoneTop = greenZone.offsetTop;
	let greenZoneBottom = greenZoneTop + greenZone.offsetHeight;
	let pointerBottom = pointer.offsetTop + pointer.offsetHeight;
	var cond = pointerBottom >= greenZoneTop && pointerBottom <= greenZoneBottom;
	if (cond) {
		updateImgs(forceDifference);
	}
	return cond;
}

async function startTimer(){
	timer = setInterval(async function(){
		time--;
		var minute = Math.floor(time/60);
		var second = time%60;
		min.innerHTML = minute;
		
		if (Math.floor(second/10) == 0) {
			second = String('0'+String(second));
		}
		sec.innerHTML = second;
		if (time == 0) {
			notify("Time up!<br>Game Over".toUpperCase());
			gameActive = false;
			clearInterval(timer);
			notify(text.toUpperCase());
			clearInterval(timer);
		}
	},1000);
}

function notify(text){
	dialogMessage.innerHTML = text;
	dialogBox.classList.add('show');
	dialogBtn.onclick = function(){
		location.reload();
	};
}

// Update game mechanics
function updateGame() {
	let oldRopePosition = ropePosition;
	forceDifference = 0;

	if (isPointerInGreen()) {
		playerStrength = playerPullSpeed;
		aiStrength = aiPullSpeedGreen;
	} else {
		playerStrength = 0;
		aiStrength = aiPullSpeedRed;
	}

	aiBaseSpeed += 0.0008;

	forceDifference = playerStrength - aiStrength;
	if (Math.abs(forceDifference) > 0.1) {
		ropePosition -= forceDifference * 0.35;
	}

	ropePosition = Math.max(0, Math.min(100, ropePosition));

	if (ropePosition !== oldRopePosition) {
		document.getElementById("rope").style.transform = `translateX(${ropePosition - 50}vw)`;
	}

	if (ropePosition <= winThreshold) {
		clearInterval(greenZoneInterval);
		for(var i=0; i<blueImg.length; i++){
			blueImg[i].src = imgSrc('b'+getRandInt(0,0));
			redImg[i].src = imgSrc('r'+getRandInt(3,4));
		}
		endGame("You Win! 🎉");
	} else if (ropePosition >= loseThreshold) {
		clearInterval(greenZoneInterval);
		for(var i=0; i<redImg.length; i++){
			blueImg[i].src = imgSrc('b'+getRandInt(3,4));
			redImg[i].src = imgSrc('r'+getRandInt(0,0));
		}
		endGame("AI Wins! 🤖<br>Game Over");
	}
}

// Handle game end
function endGame(text) {
	gameActive = false;
	clearInterval(timer);
	notify(text.toUpperCase());
}