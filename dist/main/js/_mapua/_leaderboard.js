// MAPUA Leaderboard Manager

const MAPUA_Leaderboard = {
	// Get all scores from localStorage
	getAllScores: function() {
		const data = localStorage.getItem(MAPUA_CONFIG.LEADERBOARD_STORAGE_KEY);
		return data ? JSON.parse(data) : [];
	},

	// Add new score to leaderboard
	addScore: function(playerName, score) {
		const scores = this.getAllScores();
		
		const newEntry = {
			id: Date.now(),
			name: playerName || 'Anonymous',
			score: score,
			timestamp: new Date().toISOString()
		};

		scores.push(newEntry);
		scores.sort((a, b) => b.score - a.score);
		
		// Keep only top scores
		const topScores = scores.slice(0, MAPUA_CONFIG.MAX_LEADERBOARD_ENTRIES);
		localStorage.setItem(MAPUA_CONFIG.LEADERBOARD_STORAGE_KEY, JSON.stringify(topScores));

		return newEntry;
	},

	// Get top scores
	getTopScores: function(limit = MAPUA_CONFIG.MAX_LEADERBOARD_ENTRIES) {
		const scores = this.getAllScores();
		return scores.slice(0, limit);
	},

	// Clear all scores (for testing)
	clearAllScores: function() {
		localStorage.removeItem(MAPUA_CONFIG.LEADERBOARD_STORAGE_KEY);
	},

	// Render leaderboard HTML
	renderLeaderboard: function(containerId) {
		const container = document.getElementById(containerId);
		if (!container) return;

		const scores = this.getTopScores();

		if (scores.length === 0) {
			container.innerHTML = '<div class="MAPUA-leaderboard-entry MAPUA-leaderboard-entry--empty"><p>No scores yet. Be the first!</p></div>';
			return;
		}

		container.innerHTML = scores.map((entry, index) => `
			<div class="MAPUA-leaderboard-entry">
				<div class="MAPUA-leaderboard-rank">#${index + 1}</div>
				<div class="MAPUA-leaderboard-name">${this.escapeHtml(entry.name)}</div>
				<div class="MAPUA-leaderboard-score">${MAPUA_Functions.formatNumber(entry.score)}</div>
			</div>
		`).join('');
	},

	// Escape HTML to prevent injection
	escapeHtml: function(text) {
		const div = document.createElement('div');
		div.textContent = text;
		return div.innerHTML;
	}
};

