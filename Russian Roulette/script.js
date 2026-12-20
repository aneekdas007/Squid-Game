
		function sleep(ms) {
			return new Promise(resolve => setTimeout(resolve, ms));
		}

		let totalRounds = 8;
		let roundsLeft = 8;
		let liveRounds = Math.floor(Math.random() * 3) + 3;
		let chamber = new Array(totalRounds).fill(false);
		let index = 0;
		let playerHealth = 3;
		let aiHealth = 3;
		let isPlayerTurn = true;
		let gameOver = false;
		let timer, time = 60;

		document.getElementById("liveRounds").innerText = liveRounds;

		for (let i = 0; i < liveRounds; i++) {
			let pos;
			do {
				pos = Math.floor(Math.random() * totalRounds);
			} while (chamber[pos]);
			chamber[pos] = true;
		}

		function rotateGun(deg) {
			document.getElementById("gun").style.transform = `translate(-50%, -50%) rotate(${deg}deg)`;
		}

		function updateBullets() {
			let bulletContainer = document.getElementById("bulletContainer");
			bulletContainer.innerHTML = "";
			for (let i = index; i < totalRounds; i++) {
				let bullet = document.createElement("div");
				bullet.classList.add("bullet");
				bulletContainer.appendChild(bullet);
			}
		}
		updateBullets();
		startTimer();

		function updateHealthBars() {
			document.getElementById("playerHealth").style.width = (playerHealth / 3) * 100 + "px";
			document.getElementById("aiHealth").style.width = (aiHealth / 3) * 100 + "px";
		}

		async function checkGameOver() {
			if (roundsLeft <= 0 || liveRounds <= 0) {
				rotateGun(0);
				await sleep(500);
				notify("All rounds over!<br>It's a draw".toUpperCase());
				disableButtons();
				gameOver = true;
			}
			if (playerHealth <= 0) {
				notify("You died. Game Over!".toUpperCase());
				disableButtons();
				gameOver = true;
			} else if (aiHealth <= 0) {
				notify("Opponent died. You win!".toUpperCase());
				disableButtons();
				gameOver = true;
			}
		}

		function disableButtons() {
			document.getElementById("shootPlayerBtn").disabled = true;
			document.getElementById("shootComputerBtn").disabled = true;
		}
		function enableButtons() {
			document.getElementById("shootPlayerBtn").removeAttribute('disabled');
			document.getElementById("shootComputerBtn").removeAttribute('disabled');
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
					notify("Time up. Game Over!".toUpperCase());
					gameOver = true;
					rotateGun(0);
					await sleep(500);
					disableButtons();
					clearInterval(timer);
				}
			},1000);
		}

		async function bulletAnimation(target, wasLive){
			await sleep(500);
			let bullet = document.querySelector(".bullet"); 
			if (wasLive) {
				bullet.classList.add("fire-live", target == "player" ? "player-shot" : "computer-shot");
			} else {
				bullet.classList.add("fire-blank");
			}
		}

		async function shootPlayer(shooter) {
			rotateGun(90);
			var target = 'player';
			let wasLive = chamber[index];
			if (wasLive) playerHealth--;
			index++;
			await bulletAnimation(target, wasLive);
			updateHealthBars();
			await sleep(500);
			updateBullets();
			roundsLeft--;
			if (wasLive) liveRounds--;
			checkGameOver();
			document.getElementById("liveRounds").innerText = liveRounds;
			if (gameOver) {
				return;
			}
			
			 if (shooter == 'player') {
				setTimeout(() => {
					if (wasLive) {
						isPlayerTurn = false;
						disableButtons();
						rotateGun(180);
						bulletContainer.classList.remove('p');
						bulletContainer.classList.add('c');
						computerTurn();
					}
					else{
						isPlayerTurn = true;
						bulletContainer.classList.remove('c');
						bulletContainer.classList.add('p');
						enableButtons();
						rotateGun(0);
					}
				}, 1000);
			 }
			 if (shooter == 'computer') {
				setTimeout(() => {
					isPlayerTurn = true;
					bulletContainer.classList.remove('c');
					bulletContainer.classList.add('p');
					enableButtons();
					rotateGun(0);
				}, 1000);
			 }
		}

		async function shootComputer(shooter) {
			rotateGun(-90);
			var target = 'computer';
			let wasLive = chamber[index];
			if (wasLive) aiHealth--;
			index++;
			await bulletAnimation(target, wasLive);
			updateHealthBars();
			await sleep(500);
			updateBullets();
			roundsLeft--;
			if (wasLive) liveRounds--;
			checkGameOver();
			document.getElementById("liveRounds").innerText = liveRounds;
			if (gameOver) {
				return;
			}

			if (shooter == 'computer') {
				setTimeout(() => {
					if (wasLive) {
						isPlayerTurn = true;
						bulletContainer.classList.remove('c');
						bulletContainer.classList.add('p');
						enableButtons();
						rotateGun(0);
					}
					else{
						isPlayerTurn = false;
						disableButtons();
						rotateGun(180);
						bulletContainer.classList.remove('p');
						bulletContainer.classList.add('c');
						computerTurn();
					}
				}, 1000);
			 }
			 if (shooter == 'player') {
				setTimeout(() => {
					isPlayerTurn = false;
					disableButtons();
					rotateGun(180);
					bulletContainer.classList.remove('p');
					bulletContainer.classList.add('c');
					computerTurn();
				}, 1000);
			 }
		}

		async function computerTurn() {
			let remainingBullets = totalRounds - index;
			let remainingLiveBullets = chamber.slice(index).filter(b => b).length;
			let probability = remainingLiveBullets / remainingBullets;

			let shootsSelf = (aiHealth > 1 && probability < 0.5);
			await sleep(600);
			if (!shootsSelf) {
				shootPlayer('computer');
			} else {
				shootComputer('computer');
			}
		}

		function notify(text){
			clearInterval(timer);
			disableButtons();
			dialogMessage.innerHTML = text;
			dialogBox.classList.add('show');
			dialogBtn.onclick = function(){
				location.reload();
			};
		}