// //include('./_MAPUA/_config.js')
// //include('./_MAPUA/_functions.js')
// //include('./_MAPUA/_leaderboard.js')
// //include('./_MAPUA/_game-logic.js')

$(document).ready(function() {
	const UI = {
		// Initialize UI
		init: function() {
			this.cacheElements();
			this.bindEvents();
			this.showMenu();
		},

		// Cache jQuery selectors
		cacheElements: function() {
			this.$MAPUAApp = $('#MAPUA-app');
			this.$MAPUAMenu = $('#MAPUA-menu');
			this.$MAPUAGame = $('#MAPUA-game');
			this.$MAPUAStartBtn = $('#MAPUA-start-btn');
			
			// Game screens
			this.$guessScreen = $('#MAPUA-guess-screen');
			this.$mapScreen = $('#MAPUA-map-screen');
			this.$resultsScreen = $('#MAPUA-results-screen');
			this.$gameoverScreen = $('#MAPUA-gameover-screen');

			// Game elements
			this.$guessImg = $('#MAPUA-guess-img');
			this.$floorPlan = $('#MAPUA-floor-plan');
			this.$pinMarker = $('#MAPUA-pin-marker');
			this.$actualMarker = $('#MAPUA-actual-marker');
			this.$roundNum = $('#MAPUA-round-num');
			this.$score = $('#MAPUA-score');
			this.$leaderboardList = $('#MAPUA-leaderboard-list');

			// Buttons
			this.$floorBtns = $('.MAPUA-floor-btn');
			this.$submitPinBtn = $('#MAPUA-submit-pin');
			this.$nextRoundBtn = $('#MAPUA-next-round-btn');
			this.$saveScoreBtn = $('#MAPUA-save-score-btn');
			this.$returnMenuBtn = $('#MAPUA-return-menu-btn');

			// Input
			this.$playerNameInput = $('#MAPUA-player-name');
		},

		// Bind event listeners
		bindEvents: function() {
			const self = this;

			// Start game
			this.$MAPUAStartBtn.on('click', () => {
				self.startGame();
			});

			// Floor selection
			this.$floorBtns.on('click', function() {
				const floor = $(this).data('floor');
				self.handleFloorGuess(floor);
			});

			// Map pinpointing
			this.$mapScreen.on('click', function(e) {
				self.handleMapClick(e);
			});

			// Submit pin
			this.$submitPinBtn.on('click', () => {
				self.submitPin();
			});

			// Next round
			this.$nextRoundBtn.on('click', () => {
				self.nextRound();
			});

			// Save score
			this.$saveScoreBtn.on('click', () => {
				self.saveScore();
			});

			// Return to menu
			this.$returnMenuBtn.on('click', () => {
				self.returnToMenu();
			});

			// Back links
			$('.MAPUA-menu__back-link').on('click', function(e) {
				e.preventDefault();
				window.location.href = $(this).attr('href');
			});
		},

		// Show menu
		showMenu: function() {
			this.$MAPUAMenu.show();
			this.$MAPUAGame.hide();
			MAPUA_Leaderboard.renderLeaderboard('MAPUA-leaderboard-list');
		},

		// Start game
		startGame: function() {
			MAPUA_GameLogic.init();
			this.$MAPUAMenu.hide();
			this.$MAPUAGame.show();
			this.$playerNameInput.val('');
			
			this.nextRound();
		},

		// Load next round
		nextRound: function() {
			MAPUA_GameLogic.startRound();
			
			this.$roundNum.text(MAPUA_GameLogic.state.currentRound);
			this.$score.text(MAPUA_Functions.formatNumber(MAPUA_GameLogic.state.totalScore));

			this.showGuessScreen();
		},

		// Show guess screen
		showGuessScreen: function() {
			this.$guessScreen.show();
			this.$mapScreen.hide();
			this.$resultsScreen.hide();
			this.$gameoverScreen.hide();

			const location = MAPUA_GameLogic.state.currentLocation;
			this.$guessImg.attr('src', location.image_url);
		},

		// Handle floor guess
		handleFloorGuess: function(guessedFloor) {
			const isCorrect = MAPUA_GameLogic.checkFloor(guessedFloor);

			if (!isCorrect) {
				// Wrong floor - Game Over
				this.showGameOver();
				return;
			}

			// Correct floor - Show map screen
			this.showMapScreen();
		},

		// Show map screen
		showMapScreen: function() {
			this.$guessScreen.hide();
			this.$mapScreen.show();
			this.$resultsScreen.hide();
			this.$gameoverScreen.hide();

			const location = MAPUA_GameLogic.state.currentLocation;
			this.$floorPlan.attr('src', location.floor_plan_url);
			
			// Reset markers
			this.$pinMarker.hide();
			this.$actualMarker.hide();
		},

		// Handle map click
		handleMapClick: function(e) {
			const $img = this.$floorPlan;
			const rect = $img[0].getBoundingClientRect();
			const imgRect = $img[0].getBoundingClientRect();

			// Calculate relative position to image
			const x = e.clientX - imgRect.left;
			const y = e.clientY - imgRect.top;

			// Store pin location
			MAPUA_GameLogic.recordPin(x, y);

			// Show pin marker
			this.$pinMarker.css({
				left: x + 'px',
				top: y + 'px'
			}).show();
		},

		// Submit pin guess
		submitPin: function() {
			if (MAPUA_GameLogic.state.userPinX === null) {
				alert('Please click on the map to pinpoint your location');
				return;
			}

			const result = MAPUA_GameLogic.calculateRoundScore();
			this.showResults(result);
		},

		// Show results
		showResults: function(result) {
			this.$guessScreen.hide();
			this.$mapScreen.hide();
			this.$resultsScreen.show();
			this.$gameoverScreen.hide();

			// Update result display
			$('#MAPUA-result-distance').text(result.distanceMeters);
			$('#MAPUA-result-accuracy').text(result.accuracy);
			$('#MAPUA-result-points').text(MAPUA_Functions.formatNumber(result.points));

			// Show actual location
			const location = MAPUA_GameLogic.state.currentLocation;
			this.$actualMarker.css({
				left: location.true_x + 'px',
				top: location.true_y + 'px'
			}).show();

			// Update score display
			this.$score.text(MAPUA_Functions.formatNumber(MAPUA_GameLogic.state.totalScore));

			// Update result title
			if (result.accuracy >= 90) {
				$('#MAPUA-result-title').text('Excellent!').css('color', '#4caf50');
			} else if (result.accuracy >= 70) {
				$('#MAPUA-result-title').text('Good!').css('color', '#ff9800');
			} else if (result.accuracy >= 50) {
				$('#MAPUA-result-title').text('Not Bad').css('color', '#ff9800');
			} else {
				$('#MAPUA-result-title').text('Off Target').css('color', '#f44336');
			}

			// Check if game is complete
			if (MAPUA_GameLogic.isGameComplete()) {
				this.$nextRoundBtn.text('Finish Game');
			}
		},

		// Show game over
		showGameOver: function() {
			this.$guessScreen.hide();
			this.$mapScreen.hide();
			this.$resultsScreen.hide();
			this.$gameoverScreen.show();

			$('#MAPUA-final-score').text(MAPUA_Functions.formatNumber(MAPUA_GameLogic.state.totalScore));
		},

		// Save score to leaderboard
		saveScore: function() {
			const playerName = this.$playerNameInput.val().trim();
			if (!playerName) {
				alert('Please enter your name');
				return;
			}

			MAPUA_Leaderboard.addScore(playerName, MAPUA_GameLogic.state.totalScore);
			this.returnToMenu();
		},

		// Return to menu
		returnToMenu: function() {
			this.$MAPUAGame.hide();
			this.$MAPUAMenu.show();
			MAPUA_Leaderboard.renderLeaderboard('MAPUA-leaderboard-list');
		}
	};

	// Initialize
	UI.init();
});

