var reqdFlips = 4, turn = 0;

function sleep(ms) {
	return new Promise(resolve => setTimeout(resolve, ms));
}

var userPos = {x:0, y:0};
function probability(p){
	p /= 100;
	var s = 0;
	for(var i=0; i<5; i++){
		var r = Math.random() < p;
		s = s + ((r)?1:0);
	}
	return (s>=3);
}

function getRandInt(min, max){
	return Math.floor(Math.random()*(max-min+1)+min);
}
function calcProb(gen, user){
	var d1 = Math.abs(user.x - gen.x);
	var d2 = Math.abs(user.y - gen.y);
	var p1, p2;

	if(d1 <= 5)
		p1 = 90;
	else if(d1 <= 20)
		p1 = 55;
	else if(d1 <= 35)
		p1 = 20;
	else if(d1 <= 50)
		p1 = 10;
	else if(d1 <= 75)
		p1 = 2;
	else
		p1 = 0;
	if(d2 <= 5)
		p2 = 90;
	else if(d2 <= 20)
		p2 = 55;
	else if(d2 <= 35)
		p2 = 20;
	else if(d2 <= 50)
		p2 = 10;
	else if(d2 <= 75)
		p2 = 2;
	else
		p2 = 0;
	p1 /= 100;
	p2 /= 100;
	console.log(p1+" , "+p2);

	// Combine probabilities (average of the two probabilities)
	var totalProb = (p1 + p2) / 2;

	// Generate random outcome based on the combined probability
	return probability(totalProb*100);
}
rightSlider.onclick = async function(){
	if (!animR.classList.contains('slideAnim')) {
		return;
	}
	turn++;
	var style = window.getComputedStyle(animR);
	var height = style.height;
	animR.style.height = height;
	animR.classList.toggle('slideAnim');
	userPos.y = parseFloat(height)/300*100;
	var flip = calcProb(genPos, userPos);
	await sleep(750);
	flipBlue.classList.remove('hidden');
	rightSlider.classList.add('invisible');
	dropBlue.classList.add('dropCard');
	await sleep(220);
	if(flip){
		flipRed.classList.toggle('is-flipped');
		scoreNum++;
		score.innerHTML = scoreNum;
	}
	var rand = Math.round(Math.random());
	if (rand == 1) {
		flipBlue.classList.toggle('is-flipped');
	}
	await sleep(600);
	flipBlue.classList.add('hidden');
	dropBlue.classList.remove('dropCard');
	console.log(flip);
	start.disabled = false;
	if (scoreNum >= reqdFlips) {
		clearInterval(timer);
		notify('YOU WON!');
	}
	else{
		redCard.click();
	}
}
function startTimer(){
	timer = setInterval(function(){
		time--;
		var minute = Math.floor(time/60);
		var second = time%60;
		min.innerHTML = minute;
		if (Math.floor(second/10) == 0) {
			second = String('0'+String(second));
		}
		sec.innerHTML = second;
		if (time == 0) {
			notify('GAME OVER');
			clearInterval(timer);
		}
	},1000);
}
bottomSlider.onclick = async function(){
	if (!animB.classList.contains('slideAnim')) {
		return;
	}
	turn++;
	var style = window.getComputedStyle(animB);
	var width = style.width;
	animB.style.width = width;
	animB.classList.toggle('slideAnim');
	userPos.x = parseFloat(width)/300*100;
	await sleep(750);
	rightSlider.classList.remove('invisible');
	bottomSlider.classList.add('invisible');
	animR.classList.toggle('slideAnim');
	animB.classList.toggle('slideAnim');
}

var genPos = {x:0, y:0};
var timer, time = 60, scoreNum = 0, timerFlag = false;

start.onclick = function(){
	if (start.disabled) {
		return;
	}
	turn++;
	if (!timerFlag) {
		startTimer();
		timerFlag = true;
	}
	start.disabled = true;
	genPos.x = getRandInt(20,80);
	genPos.y = getRandInt(20,80);
	rightSlider.style = "--r: "+genPos.y+"%";
	bottomSlider.style = "--b: "+genPos.x+"%";
	rightSlider.classList.add('invisible');
	bottomSlider.classList.remove('invisible');
	animB.classList.add('slideAnim');
	animR.classList.remove('slideAnim');
	flipBlue.classList.remove('dropCard');
}
function notify(text){
	start.disabled = true;
	dialogMessage.innerHTML = text;
	animB.classList.remove('slideAnim');
	animR.classList.remove('slideAnim');
	dialogBox.classList.add('show');
	dialogBtn.onclick = function(){
		location.reload();
	};
}

redCard.onclick = function(){
	if(!bottomSlider.classList.contains('invisible') && turn%3 == 1){
		bottomSlider.click();
	}
	if(!rightSlider.classList.contains('invisible') && turn%3 == 2){
		rightSlider.click();
	}
	if (bottomSlider.classList.contains('invisible') &&
		rightSlider.classList.contains('invisible') &&
		!start.disabled && turn%3 == 0) {
		start.click();
	}
}