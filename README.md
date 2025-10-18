# 🧙‍♀️ Witch Slot Machine Game

A magical-themed slot machine game built with HTML, CSS, and JavaScript featuring a mystical witch tavern atmosphere with interactive gameplay.

![Game Preview](witch%20tavern.jpg)

## ✨ Features

### 🎮 Gameplay
- **3x3 Slot Grid**: Classic slot machine layout with magical symbols
- **Multiple Symbol Types**: Rainbow 🌈, Dragon 🔥, Unicorn 🦄, Beetle 🪲, Wings 🦇, Bean 🫘, and Wild Book 📜
- **Dynamic Multipliers**: Jar multiplier cycles through X2, X5, and X10
- **Win Detection**: Horizontal and vertical line wins with wild card support
- **Auto Spin**: Long press the crystal ball for automatic spinning

### 🎨 Visual Design
- **Immersive Theme**: Witch tavern background with mystical atmosphere
- **Animated Elements**: 
  - Floating witch character with cauldron
  - Glowing crystal ball with color-changing effects
  - Spinning slot animations
  - Win celebration effects with particle animations
- **Interactive UI**: Hover effects, button animations, and visual feedback

### 🎯 Game Mechanics
- **Betting System**: Adjustable bet amounts (10-1000 coins)
- **Balance Management**: Starting balance of 1000 coins
- **Multiplier System**: Dynamic jar multiplier affects all wins
- **Wild Cards**: Book symbols act as wild cards for better combinations

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required!

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/gengvanity/slot-machine-game.git
   cd slot-machine-game
   ```

2. **Open the game**:
   - Simply open `index.html` in your web browser
   - Or use the provided `start_server.bat` for local hosting

3. **Start playing**:
   - Adjust your bet using the + and - buttons
   - Click the Spin button or press Spacebar to spin
   - Long press the crystal ball for auto-spin mode

## 🎮 How to Play

1. **Set Your Bet**: Use the + and - buttons to adjust your bet amount
2. **Spin**: Click the Spin button or press Spacebar to start spinning
3. **Win**: Match symbols horizontally or vertically to win
4. **Multipliers**: The jar multiplier affects all your wins
5. **Wild Cards**: Book symbols (📜) act as wild cards
6. **Auto Spin**: Long press the crystal ball for continuous spinning

## 🎯 Game Rules

- **Minimum Bet**: 10 coins
- **Maximum Bet**: 1000 coins or your current balance
- **Starting Balance**: 1000 coins
- **Win Conditions**:
  - 3 matching symbols in a row (horizontal)
  - 3 matching symbols in a column (vertical)
  - Wild cards substitute for any symbol
- **Multiplier**: Cycles through X2, X5, X10 and affects all wins

## 🛠️ Technical Details

### File Structure
```
slot-machine-game/
├── index.html          # Main HTML file
├── script.js           # Game logic and functionality
├── styles.css          # Styling and animations
├── start_server.bat    # Local server startup script
├── witch tavern.jpg    # Background image
├── Witch With Cauldron.png # Witch character image
└── README.md           # This file
```

### Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Advanced styling, animations, and responsive design
- **JavaScript (ES6+)**: Game logic, DOM manipulation, and event handling
- **CSS Animations**: Smooth transitions and visual effects

### Key Features Implementation
- **Game State Management**: Centralized state object for balance, bets, and game status
- **Symbol System**: Configurable icon types with colors and properties
- **Animation System**: CSS keyframes for spinning, winning, and visual effects
- **Event Handling**: Mouse and keyboard interactions
- **Auto Spin**: Timer-based automatic gameplay

## 🎨 Customization

### Adding New Symbols
Edit the `iconTypes` array in `script.js`:
```javascript
const iconTypes = [
    { name: 'newSymbol', emoji: '🆕', color: '#yourcolor' },
    // ... existing symbols
];
```

### Modifying Multipliers
Change the multiplier sequence in `script.js`:
```javascript
multiplierSequence: [2, 5, 10, 20], // Add more multipliers
```

### Styling Changes
- Modify `styles.css` for visual customizations
- Update colors, fonts, and animations
- Adjust layout dimensions and spacing

## 🐛 Known Issues

- Auto-spin may continue if balance becomes insufficient (will auto-stop)
- Game state is not persisted between browser sessions
- No sound effects (visual-only game)

## 🔮 Future Enhancements

- [ ] Sound effects and background music
- [ ] Save/load game progress
- [ ] More symbol types and special features
- [ ] Progressive jackpot system
- [ ] Mobile-responsive design improvements
- [ ] Tournament mode
- [ ] Achievement system

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Setup
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**gengvanity**
- GitHub: [@gengvanity](https://github.com/gengvanity)

## 🙏 Acknowledgments

- Inspired by classic slot machine games
- Witch tavern theme for magical atmosphere
- Emoji symbols for universal appeal
- CSS animations for smooth gameplay experience

---

**Enjoy the magical slot machine experience! 🧙‍♀️✨**