# Tic Tac Toe Game

A fully functional, modern Tic Tac Toe game with AI opponent, multiple themes, and advanced features.

## 🎮 Game Features

### Core Gameplay
- **Classic Tic Tac Toe** - Traditional 3x3 grid gameplay
- **Player vs Player** - Two human players can play against each other
- **Player vs AI** - Play against an intelligent computer opponent
- **Multiple AI Difficulties** - Easy, Medium, and Hard AI opponents
- **Move History** - Track all moves made during the game
- **Undo Functionality** - Undo the last move (if available)

### Visual Features
- **Modern Design** - Beautiful, responsive interface
- **Three Themes** - Dark, Light, and Neon themes
- **Smooth Animations** - Cell animations and winning highlights
- **Responsive Layout** - Works perfectly on desktop, tablet, and mobile
- **Visual Feedback** - Hover effects, winning cell highlights, and status updates

### Advanced Features
- **Score Tracking** - Persistent score tracking across games
- **Sound Effects** - Audio feedback for moves, wins, and draws
- **Settings Panel** - Customizable game settings
- **Keyboard Support** - Play using number keys (1-9)
- **Touch Support** - Optimized for mobile devices
- **Local Storage** - Settings and scores are saved automatically

## 🎯 How to Play

### Basic Gameplay
1. **Start the Game** - Open `TASK3.html` in your web browser
2. **Choose Mode** - Click "vs AI" to toggle between AI and Player vs Player
3. **Make Moves** - Click on any empty cell to place your mark (X or O)
4. **Win the Game** - Get three in a row (horizontally, vertically, or diagonally)
5. **Play Again** - Click "New Game" to start a fresh round

### Game Modes
- **vs AI Mode** - Play against the computer
  - Easy: AI makes random moves
  - Medium: AI uses basic strategy
  - Hard: AI uses advanced minimax algorithm
- **vs Player Mode** - Two players take turns on the same device

### Controls
- **Mouse/Touch** - Click or tap cells to make moves
- **Keyboard** - Use number keys 1-9 to select cells
- **Shortcuts**:
  - `R` - Reset game
  - `U` - Undo move
  - `M` - Toggle game mode
  - `S` - Open settings

## ⚙️ Settings

### AI Difficulty
- **Easy** - AI makes random moves (30% chance of good moves)
- **Medium** - AI uses basic strategy (70% chance of good moves)
- **Hard** - AI uses minimax algorithm (90% chance of optimal moves)

### Audio & Visual
- **Sound Effects** - Toggle audio feedback on/off
- **Animations** - Enable/disable visual animations
- **Theme Selection** - Choose between Dark, Light, and Neon themes

### Game Management
- **Reset Scores** - Clear all score tracking
- **Save Settings** - All preferences are automatically saved

## 🎨 Themes

### Dark Theme (Default)
- Modern dark background with blue accents
- Perfect for low-light environments
- Professional and easy on the eyes

### Light Theme
- Clean white background with subtle shadows
- Great for bright environments
- Classic and minimalist design

### Neon Theme
- Futuristic dark background with neon colors
- Glowing effects and vibrant accents
- Eye-catching and modern aesthetic

## 🏆 Scoring System

The game tracks:
- **Player X Wins** - Number of games won by X
- **Player O Wins** - Number of games won by O
- **Draws** - Number of tied games

Scores persist between browser sessions and are saved automatically.

## 🔧 Technical Features

### AI Implementation
- **Minimax Algorithm** - Advanced AI uses game theory for optimal moves
- **Difficulty Scaling** - AI intelligence adjusts based on selected difficulty
- **Smart Strategy** - AI blocks player wins and seeks winning opportunities

### Performance
- **Optimized Rendering** - Smooth animations and responsive interface
- **Memory Efficient** - Minimal resource usage
- **Cross-Platform** - Works on all modern browsers and devices

### Accessibility
- **Keyboard Navigation** - Full keyboard support
- **Touch Friendly** - Optimized for mobile devices
- **Visual Feedback** - Clear visual indicators for all actions
- **Screen Reader Compatible** - Proper semantic HTML structure

## 📱 Mobile Support

The game is fully responsive and includes:
- **Touch Controls** - Tap to play
- **Responsive Design** - Adapts to all screen sizes
- **Mobile Optimized** - Fast loading and smooth performance
- **Gesture Support** - Touch feedback and animations

## 🎵 Sound Effects

Audio feedback includes:
- **Move Sound** - When a player makes a move
- **Win Sound** - When someone wins
- **Draw Sound** - When the game ends in a tie
- **Undo Sound** - When undoing a move

All sounds are generated using Web Audio API for crisp, clear audio.

## 💾 Data Persistence

The game automatically saves:
- **Game Settings** - All user preferences
- **Score History** - Win/loss/draw statistics
- **Theme Selection** - Current theme preference

Data is stored in browser localStorage and persists between sessions.

## 🚀 Getting Started

1. **Download Files** - Ensure all three files are in the same directory:
   - `TASK3.html`
   - `TASK3.css`
   - `TASK3.js`

2. **Open Game** - Double-click `TASK3.html` or open it in your web browser

3. **Start Playing** - Click any cell to begin your first game!

## 🎯 Game Tips

### For Beginners
- Start with Easy AI difficulty
- Try to get three in a row while blocking your opponent
- Use the center cell strategically
- Watch for your opponent's potential winning moves

### For Advanced Players
- Try Hard AI difficulty for a real challenge
- Use the undo feature to explore different strategies
- Experiment with different opening moves
- Study the move history to improve your game

## 🔮 Future Enhancements

Potential features for future versions:
- **Online Multiplayer** - Play against friends online
- **Tournament Mode** - Multiple game rounds with brackets
- **Custom Themes** - User-created theme options
- **Statistics Dashboard** - Detailed game analytics
- **Achievement System** - Unlockable rewards and badges
- **Different Board Sizes** - 4x4, 5x5 variations

---

**Enjoy playing Tic Tac Toe! 🎮**

*Built with HTML5, CSS3, and JavaScript - No external dependencies required.*
