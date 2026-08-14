
    document.addEventListener('DOMContentLoaded', () => {
        const statusDisplay = document.querySelector('#status');
        const cells = document.querySelectorAll('.cell');
        const resetBtn = document.querySelector('#reset');

        let gameActive = true;
        let currentPlayer = "X";
        let gameState = ["", "", "", "", "", "", "", "", ""];

        const winningConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols-
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];

        const handleCellClick = (e) => {
            const clickedCell = e.target;
            const cellIndex = parseInt(clickedCell.getAttribute('data-index'));

            if (gameState[cellIndex] !== "" || !gameActive) return;

            handleCellPlayed(clickedCell, cellIndex);
            handleResultValidation();
        };

        const handleCellPlayed = (clickedCell, cellIndex) => {
            gameState[cellIndex] = currentPlayer;
            clickedCell.innerText = currentPlayer;
            clickedCell.classList.add(currentPlayer === "X" ? "text-cyan-400" : "text-rose-400");
        };

        const handleResultValidation = () => {
            let roundWon = false;
            let winCombo = [];

            for (let i = 0; i < winningConditions.length; i++) {
                const [a, b, c] = winningConditions[i];
                if (gameState[a] === "" || gameState[b] === "" || gameState[c] === "") continue;
                
                if (gameState[a] === gameState[b] && gameState[b] === gameState[c]) {
                    roundWon = true;
                    winCombo = [a, b, c];
                    break;
                }
            }

            if (roundWon) {
                const colorClass = currentPlayer === "X" ? "text-cyan-400" : "text-rose-400";
                statusDisplay.innerHTML = `Player <span class="${colorClass}">${currentPlayer}</span> Wins!`;
                winCombo.forEach(index => cells[index].classList.add('winner'));
                gameActive = false;
                return;
            }

            if (!gameState.includes("")) {
                statusDisplay.innerText = "It's a Draw!";
                gameActive = false;
                return;
            }

            handlePlayerChange();
        };

        const handlePlayerChange = () => {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
            const colorClass = currentPlayer === "X" ? "text-cyan-400" : "text-rose-400";
            statusDisplay.innerHTML = `Player <span class="${colorClass}">${currentPlayer}</span>'s Turn`;
        };

        const handleRestartGame = () => {
            gameActive = true;
            currentPlayer = "X";
            gameState = ["", "", "", "", "", "", "", "", ""];
            statusDisplay.innerHTML = `Player <span class="text-cyan-400">X</span>'s Turn`;
            cells.forEach(cell => {
                cell.innerText = "";
                cell.classList.remove('winner', 'text-cyan-400', 'text-rose-400');
            });
        };

        // Event Listeners
        cells.forEach(cell => cell.addEventListener('click', handleCellClick));
        resetBtn.addEventListener('click', handleRestartGame);
    });