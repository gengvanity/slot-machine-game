// Game State
const gameState = {
    balance: 1000.00,
    betAmount: 100.00,
    isSpinning: false,
    multiplier: 2,
    multiplierSequence: [2, 2, 5],
    currentMultiplierIndex: 0
};

// Icon types for the slot machine
const iconTypes = [
    { name: 'rainbow', emoji: '🌈', color: '#ff6b9d' },
    { name: 'book', emoji: '📜', color: '#9d4edd', isWild: true },
    { name: 'dragon', emoji: '🔥', color: '#ff6b6b' },
    { name: 'horn', emoji: '🦄', color: '#ffd93d' },
    { name: 'beetle', emoji: '🪲', color: '#6bcfff' },
    { name: 'wings', emoji: '🦇', color: '#ff9d4d' },
    { name: 'bean', emoji: '🫘', color: '#95e1d3' }
];

// DOM Elements
const balanceAmount = document.querySelector('.balance-amount');
const betValue = document.querySelector('.bet-value');
const decreaseBtn = document.querySelector('.bet-btn.decrease');
const increaseBtn = document.querySelector('.bet-btn.increase');
const spinBtn = document.querySelector('.spin-btn');
const maxBtn = document.querySelector('.max-btn');
const jarMultiplier = document.querySelector('.jar-multiplier');
const crystalBall = document.querySelector('.crystal-ball');
const bulletinText = document.querySelector('.bulletin-text');
const slotCells = document.querySelectorAll('.slot-cell');

// Initialize the game
function init() {
    updateDisplay();
    attachEventListeners();
    randomizeSlots();
}

// Update display
function updateDisplay() {
    balanceAmount.textContent = gameState.balance.toFixed(2);
    betValue.textContent = gameState.betAmount.toFixed(2);
    jarMultiplier.textContent = `X${gameState.multiplier}`;
}

// Attach event listeners
function attachEventListeners() {
    decreaseBtn.addEventListener('click', decreaseBet);
    increaseBtn.addEventListener('click', increaseBet);
    spinBtn.addEventListener('click', spin);
    maxBtn.addEventListener('click', maxBet);
    crystalBall.addEventListener('click', spin);
    
    // Long press for auto spin
    let longPressTimer;
    crystalBall.addEventListener('mousedown', () => {
        longPressTimer = setTimeout(() => {
            startAutoSpin();
        }, 1000);
    });
    crystalBall.addEventListener('mouseup', () => {
        clearTimeout(longPressTimer);
    });
    crystalBall.addEventListener('mouseleave', () => {
        clearTimeout(longPressTimer);
    });
}

// Bet controls
function decreaseBet() {
    if (gameState.betAmount > 10) {
        gameState.betAmount -= 10;
        updateDisplay();
    }
}

function increaseBet() {
    if (gameState.betAmount < gameState.balance) {
        gameState.betAmount += 10;
        updateDisplay();
    }
}

function maxBet() {
    gameState.betAmount = Math.min(1000, gameState.balance);
    updateDisplay();
}

// Randomize slot icons
function randomizeSlots() {
    slotCells.forEach(cell => {
        const icon = cell.querySelector('.slot-icon');
        if (!icon.classList.contains('book')) {
            const randomIcon = iconTypes[Math.floor(Math.random() * iconTypes.length)];
            icon.style.background = `radial-gradient(circle, ${randomIcon.color} 0%, ${adjustColor(randomIcon.color, -30)} 100%)`;
            icon.setAttribute('data-type', randomIcon.name);
            icon.style.setProperty('--emoji', `"${randomIcon.emoji}"`);
            icon.innerHTML = '';
            icon.textContent = randomIcon.emoji;
        }
    });
}

// Adjust color brightness
function adjustColor(color, percent) {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255))
        .toString(16).slice(1);
}

// Spin function
async function spin() {
    if (gameState.isSpinning) return;
    
    if (gameState.balance < gameState.betAmount) {
        showMessage('Insufficient balance!');
        return;
    }
    
    gameState.isSpinning = true;
    gameState.balance -= gameState.betAmount;
    updateDisplay();
    
    // Add spinning animation to all cells
    slotCells.forEach(cell => {
        if (!cell.querySelector('.slot-icon').classList.contains('book')) {
            cell.classList.add('spinning');
        }
    });
    
    // Stop each row one by one
    for (let row = 0; row < 3; row++) {
        // Wait before stopping this row
        await sleep(800 + (row * 400));
        
        // Stop spinning for this row
        const rowCells = Array.from(document.querySelectorAll(`[data-row="${row}"]`));
        rowCells.forEach(cell => {
            cell.classList.remove('spinning');
            // Randomize icons for this row
            const icon = cell.querySelector('.slot-icon');
            if (!icon.classList.contains('book')) {
                const randomIcon = iconTypes[Math.floor(Math.random() * iconTypes.length)];
                icon.style.background = `radial-gradient(circle, ${randomIcon.color} 0%, ${adjustColor(randomIcon.color, -30)} 100%)`;
                icon.setAttribute('data-type', randomIcon.name);
                icon.textContent = randomIcon.emoji;
            }
        });
    }
    
    // Wait a bit before checking wins
    await sleep(300);
    
    // Check for wins
    const winAmount = checkWin();
    
    if (winAmount > 0) {
        // Animate jar multiplier change
        animateJarMultiplier();
        
        // Calculate total win with multiplier
        const totalWin = winAmount * gameState.multiplier;
        gameState.balance += totalWin;
        
        // Show win message
        showWinMessage(totalWin);
        
        // Highlight winning cells
        highlightWinningCells();
        
        updateDisplay();
    }
    
    gameState.isSpinning = false;
}

// Animate jar multiplier
function animateJarMultiplier() {
    jarMultiplier.classList.add('changing');
    
    setTimeout(() => {
        // Cycle through multiplier sequence
        gameState.currentMultiplierIndex = (gameState.currentMultiplierIndex + 1) % gameState.multiplierSequence.length;
        gameState.multiplier = gameState.multiplierSequence[gameState.currentMultiplierIndex];
        jarMultiplier.textContent = `X${gameState.multiplier}`;
        jarMultiplier.classList.remove('changing');
    }, 400);
}

// Check for winning combinations
function checkWin() {
    let winAmount = 0;
    
    // Check rows
    for (let row = 0; row < 3; row++) {
        const rowCells = Array.from(document.querySelectorAll(`[data-row="${row}"]`));
        const icons = rowCells.map(cell => cell.querySelector('.slot-icon').getAttribute('data-type'));
        
        // Check if all same or with wild
        const uniqueIcons = [...new Set(icons.filter(icon => icon !== 'book'))];
        if (uniqueIcons.length === 1) {
            winAmount += gameState.betAmount * 2;
        }
    }
    
    // Check columns
    for (let col = 0; col < 3; col++) {
        const colCells = Array.from(document.querySelectorAll(`[data-col="${col}"]`));
        const icons = colCells.map(cell => cell.querySelector('.slot-icon').getAttribute('data-type'));
        
        const uniqueIcons = [...new Set(icons.filter(icon => icon !== 'book'))];
        if (uniqueIcons.length === 1) {
            winAmount += gameState.betAmount * 2;
        }
    }
    
    // Random win chance
    if (Math.random() > 0.7) {
        winAmount += gameState.betAmount * (Math.random() > 0.5 ? 2 : 3);
    }
    
    return winAmount;
}

// Highlight winning cells
function highlightWinningCells() {
    slotCells.forEach(cell => {
        cell.classList.add('winning');
    });
    
    setTimeout(() => {
        slotCells.forEach(cell => {
            cell.classList.remove('winning');
        });
    }, 1500);
}

// Show win message
function showWinMessage(amount) {
    const originalText = bulletinText.textContent;
    bulletinText.textContent = `Won: ${amount.toFixed(2)}! 🎉`;
    bulletinText.style.color = '#00ff00';
    bulletinText.style.fontSize = '24px';
    
    setTimeout(() => {
        bulletinText.textContent = originalText;
        bulletinText.style.color = '#ffd700';
        bulletinText.style.fontSize = '20px';
    }, 3000);
}

// Show message
function showMessage(message) {
    const originalText = bulletinText.textContent;
    bulletinText.textContent = message;
    bulletinText.style.color = '#ff6b6b';
    
    setTimeout(() => {
        bulletinText.textContent = originalText;
        bulletinText.style.color = '#ffd700';
    }, 2000);
}

// Auto spin
let autoSpinInterval;
function startAutoSpin() {
    if (autoSpinInterval) return;
    
    showMessage('Auto Spin Activated! 🔄');
    autoSpinInterval = setInterval(() => {
        if (gameState.balance >= gameState.betAmount && !gameState.isSpinning) {
            spin();
        } else {
            stopAutoSpin();
        }
    }, 3000);
}

function stopAutoSpin() {
    if (autoSpinInterval) {
        clearInterval(autoSpinInterval);
        autoSpinInterval = null;
        showMessage('Auto Spin Stopped');
    }
}

// Sleep utility
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Add icon emoji display
document.querySelectorAll('.slot-icon').forEach(icon => {
    if (!icon.classList.contains('book')) {
        const randomIcon = iconTypes[Math.floor(Math.random() * iconTypes.length)];
        icon.textContent = randomIcon.emoji;
    }
});

// Initialize game on load
init();

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !gameState.isSpinning) {
        e.preventDefault();
        spin();
    }
});

// Crystal ball color change is now handled by CSS animations

// Add particle effects on win
function createParticles() {
    const container = document.querySelector('.game-container');
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '10px';
        particle.style.height = '10px';
        particle.style.background = '#ffd700';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = '50%';
        particle.style.animation = `particleFall ${1 + Math.random()}s ease-out forwards`;
        container.appendChild(particle);
        
        setTimeout(() => particle.remove(), 2000);
    }
}

// Add particle animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes particleFall {
        0% { transform: translateY(0) scale(1); opacity: 1; }
        100% { transform: translateY(300px) scale(0); opacity: 0; }
    }
`;
document.head.appendChild(style);
