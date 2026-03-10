// Chess game logic
class ChessGame {
    constructor() {
        this.board = this.initializeBoard();
        this.currentTurn = 'white';
        this.selectedSquare = null;
        this.possibleMoves = [];
        this.gameOver = false;
        this.init();
    }

    initializeBoard() {
        // Initialize empty board
        const board = Array(8).fill(null).map(() => Array(8).fill(null));
        
        // Place pieces in starting positions
        const pieceOrder = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook'];
        
        // Black pieces (top)
        for (let col = 0; col < 8; col++) {
            board[0][col] = { type: pieceOrder[col], color: 'black' };
            board[1][col] = { type: 'pawn', color: 'black' };
        }
        
        // White pieces (bottom)
        for (let col = 0; col < 8; col++) {
            board[7][col] = { type: pieceOrder[col], color: 'white' };
            board[6][col] = { type: 'pawn', color: 'white' };
        }
        
        return board;
    }

    init() {
        this.renderBoard();
        this.updateTurnIndicator();
        document.getElementById('reset-btn').addEventListener('click', () => this.resetGame());
    }

    renderBoard() {
        const boardElement = document.getElementById('chess-board');
        boardElement.innerHTML = '';
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const square = document.createElement('div');
                square.className = `square ${(row + col) % 2 === 0 ? 'light' : 'dark'}`;
                square.dataset.row = row;
                square.dataset.col = col;
                
                const piece = this.board[row][col];
                if (piece) {
                    const pieceElement = document.createElement('div');
                    pieceElement.className = 'piece';
                    pieceElement.textContent = this.getPieceSymbol(piece);
                    square.appendChild(pieceElement);
                }
                
                square.addEventListener('click', () => this.handleSquareClick(row, col));
                boardElement.appendChild(square);
            }
        }
    }

    getPieceSymbol(piece) {
        const symbols = {
            white: {
                king: '♔',
                queen: '♕',
                rook: '♖',
                bishop: '♗',
                knight: '♘',
                pawn: '♙'
            },
            black: {
                king: '♚',
                queen: '♛',
                rook: '♜',
                bishop: '♝',
                knight: '♞',
                pawn: '♟'
            }
        };
        return symbols[piece.color][piece.type];
    }

    handleSquareClick(row, col) {
        if (this.gameOver) return;
        
        const piece = this.board[row][col];
        const squareKey = `${row}-${col}`;
        
        // If clicking on a possible move
        if (this.selectedSquare && this.possibleMoves.includes(squareKey)) {
            this.makeMove(this.selectedSquare.row, this.selectedSquare.col, row, col);
            this.clearSelection();
            return;
        }
        
        // If clicking on own piece, select it
        if (piece && piece.color === this.currentTurn) {
            this.selectedSquare = { row, col };
            this.possibleMoves = this.getPossibleMoves(row, col);
            this.updateBoardDisplay();
            return;
        }
        
        // If clicking on empty square or opponent piece with selection, try to move
        if (this.selectedSquare) {
            if (this.possibleMoves.includes(squareKey)) {
                this.makeMove(this.selectedSquare.row, this.selectedSquare.col, row, col);
            }
            this.clearSelection();
        }
    }

    getPossibleMoves(row, col) {
        const piece = this.board[row][col];
        if (!piece) return [];
        
        const moves = [];
        
        switch (piece.type) {
            case 'pawn':
                moves.push(...this.getPawnMoves(row, col, piece.color));
                break;
            case 'rook':
                moves.push(...this.getRookMoves(row, col, piece.color));
                break;
            case 'knight':
                moves.push(...this.getKnightMoves(row, col, piece.color));
                break;
            case 'bishop':
                moves.push(...this.getBishopMoves(row, col, piece.color));
                break;
            case 'queen':
                moves.push(...this.getQueenMoves(row, col, piece.color));
                break;
            case 'king':
                moves.push(...this.getKingMoves(row, col, piece.color));
                break;
        }
        
        // Filter out moves that would put own king in check
        return moves.filter(move => {
            const [newRow, newCol] = move.split('-').map(Number);
            return !this.wouldBeInCheck(row, col, newRow, newCol, piece.color);
        });
    }

    getPawnMoves(row, col, color) {
        const moves = [];
        const direction = color === 'white' ? -1 : 1;
        const startRow = color === 'white' ? 6 : 1;
        
        // Move forward one square
        if (this.isValidSquare(row + direction, col) && !this.board[row + direction][col]) {
            moves.push(`${row + direction}-${col}`);
            
            // Move forward two squares from starting position
            if (row === startRow && !this.board[row + 2 * direction][col]) {
                moves.push(`${row + 2 * direction}-${col}`);
            }
        }
        
        // Capture diagonally
        for (const colOffset of [-1, 1]) {
            const newCol = col + colOffset;
            if (this.isValidSquare(row + direction, newCol)) {
                const targetPiece = this.board[row + direction][newCol];
                if (targetPiece && targetPiece.color !== color) {
                    moves.push(`${row + direction}-${newCol}`);
                }
            }
        }
        
        return moves;
    }

    getRookMoves(row, col, color) {
        const moves = [];
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        
        for (const [rowDir, colDir] of directions) {
            for (let i = 1; i < 8; i++) {
                const newRow = row + rowDir * i;
                const newCol = col + colDir * i;
                
                if (!this.isValidSquare(newRow, newCol)) break;
                
                const targetPiece = this.board[newRow][newCol];
                if (!targetPiece) {
                    moves.push(`${newRow}-${newCol}`);
                } else {
                    if (targetPiece.color !== color) {
                        moves.push(`${newRow}-${newCol}`);
                    }
                    break;
                }
            }
        }
        
        return moves;
    }

    getKnightMoves(row, col, color) {
        const moves = [];
        const knightMoves = [
            [-2, -1], [-2, 1], [-1, -2], [-1, 2],
            [1, -2], [1, 2], [2, -1], [2, 1]
        ];
        
        for (const [rowOffset, colOffset] of knightMoves) {
            const newRow = row + rowOffset;
            const newCol = col + colOffset;
            
            if (this.isValidSquare(newRow, newCol)) {
                const targetPiece = this.board[newRow][newCol];
                if (!targetPiece || targetPiece.color !== color) {
                    moves.push(`${newRow}-${newCol}`);
                }
            }
        }
        
        return moves;
    }

    getBishopMoves(row, col, color) {
        const moves = [];
        const directions = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
        
        for (const [rowDir, colDir] of directions) {
            for (let i = 1; i < 8; i++) {
                const newRow = row + rowDir * i;
                const newCol = col + colDir * i;
                
                if (!this.isValidSquare(newRow, newCol)) break;
                
                const targetPiece = this.board[newRow][newCol];
                if (!targetPiece) {
                    moves.push(`${newRow}-${newCol}`);
                } else {
                    if (targetPiece.color !== color) {
                        moves.push(`${newRow}-${newCol}`);
                    }
                    break;
                }
            }
        }
        
        return moves;
    }

    getQueenMoves(row, col, color) {
        return [...this.getRookMoves(row, col, color), ...this.getBishopMoves(row, col, color)];
    }

    getKingMoves(row, col, color) {
        const moves = [];
        const directions = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1], [0, 1],
            [1, -1], [1, 0], [1, 1]
        ];
        
        for (const [rowOffset, colOffset] of directions) {
            const newRow = row + rowOffset;
            const newCol = col + colOffset;
            
            if (this.isValidSquare(newRow, newCol)) {
                const targetPiece = this.board[newRow][newCol];
                if (!targetPiece || targetPiece.color !== color) {
                    moves.push(`${newRow}-${newCol}`);
                }
            }
        }
        
        return moves;
    }

    isValidSquare(row, col) {
        return row >= 0 && row < 8 && col >= 0 && col < 8;
    }

    makeMove(fromRow, fromCol, toRow, toCol) {
        const piece = this.board[fromRow][fromCol];
        this.board[toRow][toCol] = piece;
        this.board[fromRow][fromCol] = null;
        
        // Check for pawn promotion
        if (piece.type === 'pawn' && (toRow === 0 || toRow === 7)) {
            this.board[toRow][toCol] = { type: 'queen', color: piece.color };
        }
        
        // Switch turns
        this.currentTurn = this.currentTurn === 'white' ? 'black' : 'white';
        this.updateTurnIndicator();
        
        // Check for checkmate or stalemate
        this.checkGameStatus();
        
        this.renderBoard();
    }

    wouldBeInCheck(fromRow, fromCol, toRow, toCol, color) {
        // Create a temporary board to test the move
        const tempBoard = this.board.map(row => row.map(cell => cell ? {...cell} : null));
        const piece = tempBoard[fromRow][fromCol];
        tempBoard[toRow][toCol] = piece;
        tempBoard[fromRow][fromCol] = null;
        
        // Find the king's position after the move
        let kingRow = -1, kingCol = -1;
        if (piece.type === 'king') {
            kingRow = toRow;
            kingCol = toCol;
        } else {
            for (let r = 0; r < 8; r++) {
                for (let c = 0; c < 8; c++) {
                    const p = tempBoard[r][c];
                    if (p && p.type === 'king' && p.color === color) {
                        kingRow = r;
                        kingCol = c;
                        break;
                    }
                }
                if (kingRow !== -1) break;
            }
        }
        
        // Check if any opponent piece can attack the king
        const opponentColor = color === 'white' ? 'black' : 'white';
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const p = tempBoard[r][c];
                if (p && p.color === opponentColor) {
                    const moves = this.getPieceMoves(r, c, p.type, p.color, tempBoard);
                    if (moves.some(move => {
                        const [mr, mc] = move.split('-').map(Number);
                        return mr === kingRow && mc === kingCol;
                    })) {
                        return true;
                    }
                }
            }
        }
        
        return false;
    }

    getPieceMoves(row, col, type, color, board) {
        // Helper method to get moves for a piece on a given board
        const moves = [];
        
        switch (type) {
            case 'pawn':
                const direction = color === 'white' ? -1 : 1;
                const startRow = color === 'white' ? 6 : 1;
                
                if (this.isValidSquare(row + direction, col) && !board[row + direction][col]) {
                    moves.push(`${row + direction}-${col}`);
                    if (row === startRow && !board[row + 2 * direction][col]) {
                        moves.push(`${row + 2 * direction}-${col}`);
                    }
                }
                
                for (const colOffset of [-1, 1]) {
                    const newCol = col + colOffset;
                    if (this.isValidSquare(row + direction, newCol)) {
                        const targetPiece = board[row + direction][newCol];
                        if (targetPiece && targetPiece.color !== color) {
                            moves.push(`${row + direction}-${newCol}`);
                        }
                    }
                }
                break;
            case 'rook':
                const rookDirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
                for (const [rowDir, colDir] of rookDirs) {
                    for (let i = 1; i < 8; i++) {
                        const newRow = row + rowDir * i;
                        const newCol = col + colDir * i;
                        if (!this.isValidSquare(newRow, newCol)) break;
                        const targetPiece = board[newRow][newCol];
                        if (!targetPiece) {
                            moves.push(`${newRow}-${newCol}`);
                        } else {
                            if (targetPiece.color !== color) moves.push(`${newRow}-${newCol}`);
                            break;
                        }
                    }
                }
                break;
            case 'knight':
                const knightMoves = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
                for (const [rowOffset, colOffset] of knightMoves) {
                    const newRow = row + rowOffset;
                    const newCol = col + colOffset;
                    if (this.isValidSquare(newRow, newCol)) {
                        const targetPiece = board[newRow][newCol];
                        if (!targetPiece || targetPiece.color !== color) {
                            moves.push(`${newRow}-${newCol}`);
                        }
                    }
                }
                break;
            case 'bishop':
                const bishopDirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
                for (const [rowDir, colDir] of bishopDirs) {
                    for (let i = 1; i < 8; i++) {
                        const newRow = row + rowDir * i;
                        const newCol = col + colDir * i;
                        if (!this.isValidSquare(newRow, newCol)) break;
                        const targetPiece = board[newRow][newCol];
                        if (!targetPiece) {
                            moves.push(`${newRow}-${newCol}`);
                        } else {
                            if (targetPiece.color !== color) moves.push(`${newRow}-${newCol}`);
                            break;
                        }
                    }
                }
                break;
            case 'queen':
                const queenDirs = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]];
                for (const [rowDir, colDir] of queenDirs) {
                    for (let i = 1; i < 8; i++) {
                        const newRow = row + rowDir * i;
                        const newCol = col + colDir * i;
                        if (!this.isValidSquare(newRow, newCol)) break;
                        const targetPiece = board[newRow][newCol];
                        if (!targetPiece) {
                            moves.push(`${newRow}-${newCol}`);
                        } else {
                            if (targetPiece.color !== color) moves.push(`${newRow}-${newCol}`);
                            break;
                        }
                    }
                }
                break;
            case 'king':
                const kingDirs = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
                for (const [rowOffset, colOffset] of kingDirs) {
                    const newRow = row + rowOffset;
                    const newCol = col + colOffset;
                    if (this.isValidSquare(newRow, newCol)) {
                        const targetPiece = board[newRow][newCol];
                        if (!targetPiece || targetPiece.color !== color) {
                            moves.push(`${newRow}-${newCol}`);
                        }
                    }
                }
                break;
        }
        
        return moves;
    }

    isInCheck(color) {
        // Find the king
        let kingRow = -1, kingCol = -1;
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const piece = this.board[r][c];
                if (piece && piece.type === 'king' && piece.color === color) {
                    kingRow = r;
                    kingCol = c;
                    break;
                }
            }
            if (kingRow !== -1) break;
        }
        
        if (kingRow === -1) return false;
        
        // Check if any opponent piece can attack the king
        const opponentColor = color === 'white' ? 'black' : 'white';
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const piece = this.board[r][c];
                if (piece && piece.color === opponentColor) {
                    const moves = this.getPieceMoves(r, c, piece.type, piece.color, this.board);
                    if (moves.some(move => {
                        const [mr, mc] = move.split('-').map(Number);
                        return mr === kingRow && mc === kingCol;
                    })) {
                        return true;
                    }
                }
            }
        }
        
        return false;
    }

    hasValidMoves(color) {
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const piece = this.board[r][c];
                if (piece && piece.color === color) {
                    const moves = this.getPossibleMoves(r, c);
                    if (moves.length > 0) {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    checkGameStatus() {
        const inCheck = this.isInCheck(this.currentTurn);
        const hasMoves = this.hasValidMoves(this.currentTurn);
        
        if (inCheck && !hasMoves) {
            const winner = this.currentTurn === 'white' ? 'Black' : 'White';
            this.showStatus(`${winner} wins by checkmate!`);
            this.gameOver = true;
        } else if (!inCheck && !hasMoves) {
            this.showStatus('Stalemate!');
            this.gameOver = true;
        } else if (inCheck) {
            this.showStatus(`${this.currentTurn === 'white' ? 'White' : 'Black'} is in check!`);
        } else {
            this.showStatus('');
        }
    }

    updateBoardDisplay() {
        const squares = document.querySelectorAll('.square');
        squares.forEach(square => {
            square.classList.remove('selected', 'possible-move', 'in-check');
        });
        
        if (this.selectedSquare) {
            const selectedSquare = document.querySelector(
                `[data-row="${this.selectedSquare.row}"][data-col="${this.selectedSquare.col}"]`
            );
            if (selectedSquare) {
                selectedSquare.classList.add('selected');
            }
            
            this.possibleMoves.forEach(move => {
                const [row, col] = move.split('-').map(Number);
                const square = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
                if (square) {
                    square.classList.add('possible-move');
                }
            });
        }
        
        // Highlight king in check
        if (this.isInCheck(this.currentTurn)) {
            for (let r = 0; r < 8; r++) {
                for (let c = 0; c < 8; c++) {
                    const piece = this.board[r][c];
                    if (piece && piece.type === 'king' && piece.color === this.currentTurn) {
                        const square = document.querySelector(`[data-row="${r}"][data-col="${c}"]`);
                        if (square) {
                            square.classList.add('in-check');
                        }
                    }
                }
            }
        }
    }

    clearSelection() {
        this.selectedSquare = null;
        this.possibleMoves = [];
        this.updateBoardDisplay();
    }

    updateTurnIndicator() {
        const turnElement = document.getElementById('current-turn');
        turnElement.textContent = `${this.currentTurn === 'white' ? 'White' : 'Black'} to move`;
    }

    showStatus(message) {
        const statusElement = document.getElementById('status-message');
        statusElement.textContent = message;
    }

    resetGame() {
        this.board = this.initializeBoard();
        this.currentTurn = 'white';
        this.selectedSquare = null;
        this.possibleMoves = [];
        this.gameOver = false;
        this.updateTurnIndicator();
        this.showStatus('');
        this.renderBoard();
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new ChessGame();
});
