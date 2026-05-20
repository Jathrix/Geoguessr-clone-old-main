// MAPUA Game Logic

const MAPUA_GameLogic = {
	// Game state
	state: {
		currentRound: 0,
		totalScore: 0,
		currentLocation: null,
		userGuessFloor: null,
		userPinX: null,
		userPinY: null,
		roundScore: 0
	},

	// Initialize game state
	init: function() {
		this.state = {
			currentRound: 0,
			totalScore: 0,
			currentLocation: null,
			userGuessFloor: null,
			userPinX: null,
			userPinY: null,
			roundScore: 0
		};
		window.MAPUA_session_locations = [];
	},

	// Start a new round
	startRound: function() {
		this.state.currentRound++;
		this.state.currentLocation = MAPUA_Functions.getNextLocation();
		this.state.userGuessFloor = null;
		this.state.userPinX = null;
		this.state.userPinY = null;
		this.state.roundScore = 0;
	},

	// Check if player guessed correct floor
	checkFloor: function(guessedFloor) {
		this.state.userGuessFloor = guessedFloor;
		return guessedFloor === this.state.currentLocation.floor;
	},

	// Record player's pin location
	recordPin: function(x, y) {
		this.state.userPinX = x;
		this.state.userPinY = y;
	},

	// Calculate score for this round
	calculateRoundScore: function() {
		if (!this.state.currentLocation) return 0;

		const distance = MAPUA_Functions.calculateDistance(
			this.state.userPinX,
			this.state.userPinY,
			this.state.currentLocation.true_x,
			this.state.currentLocation.true_y
		);

		this.state.roundScore = MAPUA_Functions.calculatePoints(distance);
		this.state.totalScore += this.state.roundScore;

		return {
			distance: distance,
			distanceMeters: MAPUA_Functions.pixelsToMeters(distance),
			accuracy: MAPUA_Functions.calculateAccuracy(distance),
			points: this.state.roundScore
		};
	},

	// Check if game is complete
	isGameComplete: function() {
		return this.state.currentRound >= MAPUA_CONFIG.TOTAL_ROUNDS;
	},

	// Get current state
	getState: function() {
		return JSON.parse(JSON.stringify(this.state));
	}
};

