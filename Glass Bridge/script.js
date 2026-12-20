function sleep(ms) {
	return new Promise(resolve => setTimeout(resolve, ms));
}
var tileLine, tile0, tile1, tile2, tiles, brokenImg, time = 90, score = 0, current = 8, timer;

function generateTiles(n){
	tileLine = document.getElementsByClassName('tileLine');
	for(var i=1; i<=n; i++){
		var clone = tileLine[0].cloneNode(true);
		tileSet.appendChild(clone);
	}
}
function setTiles(){
	tile0 = document.getElementsByClassName('tile0');
	tile1 = document.getElementsByClassName('tile1');
	tile2 = document.getElementsByClassName('tile2');
	tiles = document.getElementsByClassName('tile');
	brokenImg = document.getElementsByClassName('brokenImg');
	correctImg = document.getElementsByClassName('correctImg');
	for(var i=0; i<tileLine.length; i++){
		var correct = Math.floor(Math.random()*3);
		if(correct == 0){
			tile1[i].classList.add('broken');
			tile2[i].classList.add('broken');
		}
		else if (correct == 1) {
			tile0[i].classList.add('broken');
			tile2[i].classList.add('broken');
		}
		else if(correct == 2){
			tile0[i].classList.add('broken');
			tile1[i].classList.add('broken');
		}
	}
}

async function showTiles(time){
	for(var i=0; i<tiles.length; i++){
		var tile = tiles[i];
		if (!tile.classList.contains('broken')) {
			correctImg[i].classList.remove('hidden');
		}
	}
	await sleep(time);
	for(var i=0; i<tiles.length; i++){
		var tile = tiles[i];
		if (!tile.classList.contains('broken')) {
			correctImg[i].classList.add('hidden');
		}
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
			alert('You ran out of time!');
			clearInterval(timer);
		}
	},1000);
}

if (!localStorage.glassScore) {
	localStorage.glassScore = 0;
}
generateTiles(8);
setTiles();

for(var i=0; i<tiles.length; i++){
	var tile = tiles[i];
	tile.addEventListener('click', async function(){
		if (!notifyBox.classList.contains('hidden')) {
			return;
		}
		var clicked;
		for(var k=0; k<tileLine.length; k++){
			if (tileLine[k].contains(this)) {
				clicked = k;
				break;
			}
		}
		if (clicked != current) {
			return;
		}
		else{
			current--;
		}
		var a;
		for(var j=0; j<brokenImg.length; j++){
			if (this.contains(brokenImg[j])) {
				a = j;
				break;
			}
		}
		if (this.classList.contains('broken')) {
			clearInterval(timer);
			brokenImg[a].classList.remove('hidden');
			await sleep(1000);
			notify('You stepped on the wrong tile!');
		}
		else{
			correctImg[a].classList.remove('hidden');
			score++;
			await sleep(1000);
			if (current == 0) {
				clearInterval(timer);
				notify('You won!');
			}
		}
	});
}

function notify(text){
	if (score > Number(localStorage.glassScore)) {
		localStorage.glassScore = score;
	}
	notifyText.innerHTML = text;
	notifyScore.innerHTML = score;
	notifyHighScore.innerHTML = localStorage.glassScore;
	notifyBox.classList.remove('hidden');

	replayBtn.addEventListener('click',function(){
		location.reload();
	});
}

start.onclick = function(){
	introBox.classList.add('hidden');
	gameArea.classList.remove('hidden');
	showTiles(500);
	startTimer();
};