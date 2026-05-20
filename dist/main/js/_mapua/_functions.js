// MAPUA Game Helper Functions

const MAPUA_Functions = {
	// Get random location from the config
	getRandomLocation: function() {
		const locations = MAPUA_CONFIG.LOCATIONS;
		return locations[Math.floor(Math.random() * locations.length)];
	},

	// Get used locations array (to avoid repeats in a game session)
	getSessionLocations: function() {
		if (!window.MAPUA_session_locations) {
			window.MAPUA_session_locations = [];
		}
		return window.MAPUA_session_locations;
	},

	// Get next unused location
	getNextLocation: function() {
		const usedLocations = this.getSessionLocations();
		const availableLocations = MAPUA_CONFIG.LOCATIONS.filter(loc => 
			!usedLocations.find(used => used.id === loc.id)
		);

		if (availableLocations.length === 0) {
			// Reset if all used
			window.MAPUA_session_locations = [];
			return this.getNextLocation();
		}

		const location = availableLocations[Math.floor(Math.random() * availableLocations.length)];
		usedLocations.push(location);
		return location;
	},

	// Calculate distance between two points
	calculateDistance: function(x1, y1, x2, y2) {
		const dx = x2 - x1;
		const dy = y2 - y1;
		return Math.sqrt(dx * dx + dy * dy);
	},

	// Calculate points based on distance
	calculatePoints: function(distance) {
		const maxDistance = MAPUA_CONFIG.MAX_DISTANCE_PIXELS;
		const maxPoints = MAPUA_CONFIG.MAX_POINTS_PER_ROUND;
		
		if (distance > maxDistance) {
			return 0;
		}
		
		const points = Math.max(0, maxPoints - (distance / maxDistance * maxPoints));
		return Math.round(points);
	},

	// Convert pixels to meters (approximate)
	pixelsToMeters: function(pixels) {
		return (pixels / MAPUA_CONFIG.SCALE_FACTOR).toFixed(1);
	},

	// Calculate accuracy percentage
	calculateAccuracy: function(distance) {
		const maxDistance = MAPUA_CONFIG.MAX_DISTANCE_PIXELS;
		const accuracy = Math.max(0, 100 - (distance / maxDistance * 100));
		return Math.round(accuracy);
	},

	// Get floor name from floor number
	getFloorName: function(floorNum) {
		return MAPUA_CONFIG.FLOORS[floorNum] || 'Unknown';
	},

	// Format number with commas
	formatNumber: function(num) {
		return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
	}
};

