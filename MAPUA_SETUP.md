# MAPUA University Building Game - Setup Guide

## Overview
This is a specialized Geoguessr-style game for exploring the MAPUA University Makati building. Players guess which floor a photo is from, then pinpoint their exact location on a floor plan to earn points.

## Features
- ✅ Floor guessing (7 floors: Ground to 6th)
- ✅ Location pinpointing on interactive floor maps
- ✅ Distance-based scoring (max 5000 points per round)
- ✅ Persistent leaderboard (browser localStorage)
- ✅ 10 rounds per game
- ✅ Full responsive design

## Game Flow
1. **Start Screen** → Shows leaderboard + "Start Game" button
2. **Floor Guess** → Player sees building photo, guesses which floor
3. **Correct Floor** → Shows floor map, player clicks to pinpoint location
4. **Results** → Shows accuracy, distance, and points earned
5. **Game Over** → Save score to leaderboard (or next round if still have rounds)

## Adding Your Images

### Step 1: Prepare Your Images

#### Location Photos (Interior Views)
- **Path**: `src/main/img/MAPUA/locations/`
- **Format**: PNG, JPG
- **Naming**: `floorX_location.png` (e.g., `floor2_hallway.png`)
- **Resolution**: Recommended 1024x768 or similar

#### Floor Plans (2D Overhead Maps)
- **Path**: `src/main/img/MAPUA/floorplans/`
- **Format**: PNG, JPG
- **Naming**: `floorX.png` (e.g., `floor2.png`)
- **Important**: Coordinate system starts at top-left (0,0)

### Step 2: Update Configuration

Edit `src/main/js/_MAPUA/_config.js` and update the `LOCATIONS` array:

```javascript
{
  id: 'img_001',
  image_url: '/img/MAPUA/locations/floor2_hallway.png',
  floor_plan_url: '/img/MAPUA/floorplans/floor2.png',
  floor: 1,              // 0=Ground, 1=1st, 2=2nd, etc.
  true_x: 250,           // Correct X position on floor plan (pixels)
  true_y: 150,           // Correct Y position on floor plan (pixels)
  description: 'Floor 2 Hallway'
}
```

### Step 3: Calibrate Coordinates

To find the correct `true_x` and `true_y`:

1. Open the floor plan image in an image editor (Photoshop, GIMP, etc.)
2. Identify where the photo location is
3. Use the pixel ruler to get X, Y coordinates from top-left
4. Enter these values in the config

**Tip**: You can also use browser DevTools:
- Right-click floor plan → Inspect
- Click to place a pin
- Check the coordinates shown

### Step 4: Test Scoring

The scoring algorithm:
```
Distance = √((x₂-x₁)² + (y₂-y₁)²)
Points = max(0, 5000 - (Distance/500 × 5000))
```

- **0 px distance** = 5000 points (perfect)
- **250 px distance** = 2500 points (50% accuracy)
- **500+ px distance** = 0 points (too far)

Adjust `MAX_DISTANCE_PIXELS` in `_config.js` to change difficulty.

## Configuration Options

### In `_config.js`:
```javascript
TOTAL_ROUNDS: 10,              // Rounds per game
MAX_POINTS_PER_ROUND: 5000,   // Max points per round
MAX_DISTANCE_PIXELS: 500,     // Max distance for scoring
SCALE_FACTOR: 2,              // Pixels to meters (optional)
MAX_LEADERBOARD_ENTRIES: 10   // Leaderboard size
```

### Floor Names:
```javascript
FLOORS: [
  'Ground Floor',
  '1st Floor',
  '2nd Floor',
  // ... up to 6th Floor
]
```

## How to Run

### Build & Run with Gulp
```bash
# Install dependencies
npm install

# Start development server with hot reload
npm run watch

# Or just build once
npm run build
```

The game will be available at: `http://localhost:3000/MAPUA.html`

### Direct Access
After building, open: `dist/main/MAPUA.html`

## Files Modified/Created

### New Files:
- `src/main/html/MAPUA.html` - Main page
- `src/main/html/_MAPUA/_menu.html` - Menu & leaderboard
- `src/main/html/_MAPUA/_game.html` - Game screens
- `src/main/js/MAPUA.js` - Main controller
- `src/main/js/_MAPUA/_config.js` - Configuration
- `src/main/js/_MAPUA/_functions.js` - Helper functions
- `src/main/js/_MAPUA/_game-logic.js` - Game logic
- `src/main/js/_MAPUA/_leaderboard.js` - Leaderboard manager
- `src/main/sass/MAPUA.scss` - Main styles
- `src/main/img/MAPUA/` - Image directories

### Modified Files:
- `src/main/html/_main_home/_enter-section.html` - Added MAPUA game link
- `src/main/sass/blocks/_main_home/_enter-section.scss` - Special games card styling

## Leaderboard

Scores are saved to browser localStorage with key: `MAPUA_leaderboard`

### Clear Leaderboard (for testing):
```javascript
// In browser console
localStorage.removeItem('MAPUA_leaderboard');
```

### Export Leaderboard:
```javascript
const scores = JSON.parse(localStorage.getItem('MAPUA_leaderboard'));
console.table(scores);
```

## Troubleshooting

### Game won't start
- Verify all image URLs in `_config.js` exist
- Check browser console for errors
- Ensure jQuery is loaded

### Images not loading
- Check file paths: `/img/MAPUA/locations/...`
- Verify image names match config exactly
- Use absolute paths starting with `/`

### Scores not saving
- Check if localStorage is enabled in browser
- Look for quota exceeded errors
- Try clearing cache

### Wrong floor detection not working
- Verify `floor` number in config (0-6)
- Check floor buttons have correct `data-floor` attribute

## Next Steps

1. ✅ Prepare your building photos (min 7 photos, 1-2 per floor)
2. ✅ Determine floor plan coordinates for each photo location
3. ✅ Update `_MAPUA/_config.js` with your images and coordinates
4. ✅ Test the game locally
5. ✅ Adjust difficulty (MAX_DISTANCE_PIXELS, TOTAL_ROUNDS)
6. ✅ Deploy!

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Requires localStorage support
- Requires CSS Grid support

