// Tic Tac Toe Game JavaScript
class TicTacToeGame {
    constructor() {
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.currentPlayer = 'X';
        this.gameMode = 'ai'; // 'ai' or 'player'
        this.gameActive = true;
        this.moveHistory = [];
        this.scores = { X: 0, O: 0, draw: 0 };
        this.settings = {
            difficulty: 'medium',
            soundEnabled: true,
            animationsEnabled: true,
            theme: 'dark'
        };
        this.aiDifficulty = {
            easy: 0.3,
            medium: 0.7,
            hard: 0.9
        };
        
        this.init();
    }

    init() {
        this.loadSettings();
        this.loadScores();
        this.bindEvents();
        this.applyTheme();
        this.updateDisplay();
        this.showWelcomeMessage();
    }

    bindEvents() {
        // Cell clicks
        document.querySelectorAll('.cell').forEach((cell, index) => {
            cell.addEventListener('click', () => this.handleCellClick(index));
        });

        // Control buttons
        document.getElementById('reset-btn').addEventListener('click', () => this.resetGame());
        document.getElementById('undo-btn').addEventListener('click', () => this.undoMove());
        document.getElementById('settings-btn').addEventListener('click', () => this.openSettings());
        document.getElementById('mode-btn').addEventListener('click', () => this.toggleGameMode());

        // Modal events
        document.getElementById('close-settings').addEventListener('click', () => this.closeSettings());
        document.getElementById('save-settings').addEventListener('click', () => this.saveSettings());
        document.getElementById('reset-scores').addEventListener('click', () => this.resetScores());
        document.getElementById('play-again-btn').addEventListener('click', () => this.playAgain());
        document.getElementById('close-game-over').addEventListener('click', () => this.closeGameOver());

        // Settings inputs
        document.getElementById('difficulty-select').addEventListener('change', (e) => {
            this.settings.difficulty = e.target.value;
        });
        document.getElementById('sound-toggle').addEventListener('change', (e) => {
            this.settings.soundEnabled = e.target.checked;
        });
        document.getElementById('animations-toggle').addEventListener('change', (e) => {
            this.settings.animationsEnabled = e.target.checked;
        });
        document.getElementById('theme-select').addEventListener('change', (e) => {
            this.settings.theme = e.target.value;
            this.applyTheme();
        });

        // Close modals when clicking outside
        document.getElementById('settings-modal').addEventListener('click', (e) => {
            if (e.target.id === 'settings-modal') {
                this.closeSettings();
            }
        });
        document.getElementById('game-over-modal').addEventListener('click', (e) => {
            if (e.target.id === 'game-over-modal') {
                this.closeGameOver();
            }
        });
    }

    handleCellClick(index) {
        if (!this.gameActive || this.board[index] !== '') {
            return;
        }

        this.makeMove(index, this.currentPlayer);
        
        if (this.gameMode === 'ai' && this.gameActive && this.currentPlayer === 'O') {
            setTimeout(() => {
                this.makeAIMove();
            }, 500);
        }
    }

    makeMove(index, player) {
        this.board[index] = player;
        this.moveHistory.push({ index, player, board: [...this.board] });
        
        this.updateBoard();
        this.updateHistory();
        this.playSound('move');
        
        if (this.settings.animationsEnabled) {
            this.animateCell(index);
        }

        if (this.checkWinner()) {
            this.handleGameEnd('win');
        } else if (this.isBoardFull()) {
            this.handleGameEnd('draw');
        } else {
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            this.updateDisplay();
        }
    }

    makeAIMove() {
        if (!this.gameActive) return;

        const bestMove = this.getBestMove();
        this.makeMove(bestMove, 'O');
    }

    getBestMove() {
        const difficulty = this.aiDifficulty[this.settings.difficulty];
        
        // Easy: Random moves
        if (Math.random() < difficulty) {
            return this.getRandomMove();
        }
        
        // Hard: Minimax algorithm
        return this.getMinimaxMove();
    }

    getRandomMove() {
        const availableMoves = this.board.map((cell, index) => cell === '' ? index : null).filter(val => val !== null);
        return availableMoves[Math.floor(Math.random() * availableMoves.length)];
    }

    getMinimaxMove() {
        let bestScore = -Infinity;
        let bestMove = 0;

        for (let i = 0; i < 9; i++) {
            if (this.board[i] === '') {
                this.board[i] = 'O';
                const score = this.minimax(this.board, 0, false);
                this.board[i] = '';
                
                if (score > bestScore) {
                    bestScore = score;
                    bestMove = i;
                }
            }
        }

        return bestMove;
    }

    minimax(board, depth, isMaximizing) {
        const winner = this.checkWinner();
        
        if (winner === 'O') return 10 - depth;
        if (winner === 'X') return depth - 10;
        if (this.isBoardFull()) return 0;

        if (isMaximizing) {
            let bestScore = -Infinity;
            for (let i = 0; i < 9; i++) {
                if (board[i] === '') {
                    board[i] = 'O';
                    const score = this.minimax(board, depth + 1, false);
                    board[i] = '';
                    bestScore = Math.max(score, bestScore);
                }
            }
            return bestScore;
        } else {
            let bestScore = Infinity;
            for (let i = 0; i < 9; i++) {
                if (board[i] === '') {
                    board[i] = 'X';
                    const score = this.minimax(board, depth + 1, true);
                    board[i] = '';
                    bestScore = Math.min(score, bestScore);
                }
            }
            return bestScore;
        }
    }

    checkWinner() {
        const winningCombinations = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];

        for (let combination of winningCombinations) {
            const [a, b, c] = combination;
            if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
                this.highlightWinningCells(combination);
                return this.board[a];
            }
        }

        return null;
    }

    highlightWinningCells(combination) {
        if (this.settings.animationsEnabled) {
            combination.forEach(index => {
                const cell = document.querySelector(`[data-index="${index}"]`);
                cell.classList.add('winning');
            });
        }
    }

    isBoardFull() {
        return this.board.every(cell => cell !== '');
    }

    handleGameEnd(result) {
        this.gameActive = false;
        
        if (result === 'win') {
            const winner = this.currentPlayer;
            this.scores[winner]++;
            this.showGameOverModal(winner, 'win');
            this.playSound('win');
        } else if (result === 'draw') {
            this.scores.draw++;
            this.showGameOverModal(null, 'draw');
            this.playSound('draw');
        }

        this.updateScores();
        this.saveScores();
    }

    showGameOverModal(winner, result) {
        const modal = document.getElementById('game-over-modal');
        const title = document.getElementById('game-over-title');
        const icon = document.getElementById('result-icon');
        const message = document.getElementById('result-message');

        if (result === 'win') {
            title.textContent = `${winner} Wins!`;
            icon.textContent = winner === 'X' ? '❌' : '⭕';
            message.textContent = `Congratulations! ${winner} is the winner!`;
        } else {
            title.textContent = "It's a Draw!";
            icon.textContent = '🤝';
            message.textContent = 'Great game! No one wins this round.';
        }

        modal.classList.add('show');
    }

    closeGameOver() {
        document.getElementById('game-over-modal').classList.remove('show');
    }

    playAgain() {
        this.closeGameOver();
        this.resetGame();
    }

    resetGame() {
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.moveHistory = [];
        
        this.updateBoard();
        this.updateDisplay();
        this.updateHistory();
        this.updateGameStatus('Make your move!');
        
        // Remove winning highlights
        document.querySelectorAll('.cell').forEach(cell => {
            cell.classList.remove('winning');
        });
    }

    undoMove() {
        if (this.moveHistory.length === 0 || !this.gameActive) return;

        // Remove last move
        this.moveHistory.pop();
        
        if (this.moveHistory.length > 0) {
            const lastMove = this.moveHistory[this.moveHistory.length - 1];
            this.board = [...lastMove.board];
            this.currentPlayer = lastMove.player === 'X' ? 'O' : 'X';
        } else {
            this.board = ['', '', '', '', '', '', '', '', ''];
            this.currentPlayer = 'X';
        }

        this.updateBoard();
        this.updateDisplay();
        this.updateHistory();
        this.updateGameStatus('Make your move!');
        
        // Remove winning highlights
        document.querySelectorAll('.cell').forEach(cell => {
            cell.classList.remove('winning');
        });

        this.playSound('undo');
    }

    toggleGameMode() {
        this.gameMode = this.gameMode === 'ai' ? 'player' : 'ai';
        const modeBtn = document.getElementById('mode-btn');
        modeBtn.textContent = this.gameMode === 'ai' ? 'vs AI' : 'vs Player';
        
        this.resetGame();
        this.updateGameStatus(this.gameMode === 'ai' ? 'Playing against AI' : 'Player vs Player');
    }

    updateBoard() {
        document.querySelectorAll('.cell').forEach((cell, index) => {
            cell.textContent = this.board[index];
            cell.className = `cell ${this.board[index].toLowerCase()}`;
        });
    }

    updateDisplay() {
        const currentPlayerText = document.getElementById('current-player-text');
        if (this.gameMode === 'ai') {
            currentPlayerText.textContent = this.currentPlayer === 'X' ? "Your Turn" : "AI's Turn";
        } else {
            currentPlayerText.textContent = `Player ${this.currentPlayer}'s Turn`;
        }
    }

    updateScores() {
        document.getElementById('score-x').textContent = this.scores.X;
        document.getElementById('score-o').textContent = this.scores.O;
        document.getElementById('score-draw').textContent = this.scores.draw;
    }

    updateGameStatus(message) {
        document.querySelector('.status-message').textContent = message;
    }

    updateHistory() {
        const historyList = document.getElementById('history-list');
        historyList.innerHTML = '';

        this.moveHistory.forEach((move, index) => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <span>Move ${index + 1}: ${move.player}</span>
                <span>Cell ${move.index + 1}</span>
            `;
            historyList.appendChild(historyItem);
        });

        // Scroll to bottom
        historyList.scrollTop = historyList.scrollHeight;
    }

    animateCell(index) {
        const cell = document.querySelector(`[data-index="${index}"]`);
        cell.classList.add('bounce');
        
        setTimeout(() => {
            cell.classList.remove('bounce');
        }, 1000);
    }

    playSound(type) {
        if (!this.settings.soundEnabled) return;

        // Create audio context for sound effects
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        let frequency;
        switch (type) {
            case 'move':
                frequency = 800;
                break;
            case 'win':
                frequency = 1000;
                break;
            case 'draw':
                frequency = 600;
                break;
            case 'undo':
                frequency = 400;
                break;
            default:
                frequency = 500;
        }

        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    }

    openSettings() {
        document.getElementById('settings-modal').classList.add('show');
    }

    closeSettings() {
        document.getElementById('settings-modal').classList.remove('show');
    }

    saveSettings() {
        this.settings.difficulty = document.getElementById('difficulty-select').value;
        this.settings.soundEnabled = document.getElementById('sound-toggle').checked;
        this.settings.animationsEnabled = document.getElementById('animations-toggle').checked;
        this.settings.theme = document.getElementById('theme-select').value;
        
        this.applyTheme();
        this.saveSettingsToStorage();
        this.closeSettings();
        
        this.showNotification('Settings saved!', 'success');
    }

    resetScores() {
        if (confirm('Are you sure you want to reset all scores?')) {
            this.scores = { X: 0, O: 0, draw: 0 };
            this.updateScores();
            this.saveScores();
            this.showNotification('Scores reset!', 'info');
        }
    }

    applyTheme() {
        const body = document.body;
        body.className = `${this.settings.theme}-theme`;
    }

    showWelcomeMessage() {
        setTimeout(() => {
            this.showNotification('Welcome to Tic Tac Toe! Click a cell to start playing.', 'info');
        }, 1000);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Add notification styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 1001;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;

        // Set background color based on type
        switch (type) {
            case 'success':
                notification.style.background = '#10b981';
                break;
            case 'error':
                notification.style.background = '#ef4444';
                break;
            case 'warning':
                notification.style.background = '#f59e0b';
                break;
            default:
                notification.style.background = '#3b82f6';
        }

        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Storage methods
    saveSettings() {
        localStorage.setItem('ticTacToe_settings', JSON.stringify(this.settings));
    }

    loadSettings() {
        const saved = localStorage.getItem('ticTacToe_settings');
        if (saved) {
            this.settings = { ...this.settings, ...JSON.parse(saved) };
        }
        
        // Update UI elements
        document.getElementById('difficulty-select').value = this.settings.difficulty;
        document.getElementById('sound-toggle').checked = this.settings.soundEnabled;
        document.getElementById('animations-toggle').checked = this.settings.animationsEnabled;
        document.getElementById('theme-select').value = this.settings.theme;
    }

    saveScores() {
        localStorage.setItem('ticTacToe_scores', JSON.stringify(this.scores));
    }

    loadScores() {
        const saved = localStorage.getItem('ticTacToe_scores');
        if (saved) {
            this.scores = JSON.parse(saved);
        }
        this.updateScores();
    }
}

// Initialize the game when the page loads
let game;
document.addEventListener('DOMContentLoaded', () => {
    game = new TicTacToeGame();
});

// Add keyboard support
document.addEventListener('keydown', (e) => {
    if (!game || !game.gameActive) return;

    const keyMap = {
        '1': 0, '2': 1, '3': 2,
        '4': 3, '5': 4, '6': 5,
        '7': 6, '8': 7, '9': 8
    };

    if (keyMap.hasOwnProperty(e.key)) {
        game.handleCellClick(keyMap[e.key]);
    }

    // Keyboard shortcuts
    if (e.key === 'r' || e.key === 'R') {
        game.resetGame();
    } else if (e.key === 'u' || e.key === 'U') {
        game.undoMove();
    } else if (e.key === 'm' || e.key === 'M') {
        game.toggleGameMode();
    } else if (e.key === 's' || e.key === 'S') {
        game.openSettings();
    }
});

// Add touch support for mobile
document.addEventListener('touchstart', (e) => {
    if (e.target.classList.contains('cell')) {
        e.target.style.transform = 'scale(0.95)';
    }
});

document.addEventListener('touchend', (e) => {
    if (e.target.classList.contains('cell')) {
        e.target.style.transform = '';
    }
});
