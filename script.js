document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('game-board');
    const scoreDisplay = document.getElementById('score');
    let snake = [{ x: 10, y: 10 }];
    let dx = 0;
    let dy = 0;
    let score = 0;
    let gameInterval = null;

    let food = generateFood(); // Gerar comida inicialmente

    function draw() {
        gameBoard.innerHTML = '';
        drawSnake();
        drawFood();
    }

    function drawSnake() {
        snake.forEach(segment => {
            const snakeElement = document.createElement('div');
            snakeElement.style.gridRowStart = segment.y;
            snakeElement.style.gridColumnStart = segment.x;
            snakeElement.classList.add('snake');
            gameBoard.appendChild(snakeElement);
        });
    }

    function drawFood() {
        const foodElement = document.createElement('div');
        foodElement.style.gridRowStart = food.y;
        foodElement.style.gridColumnStart = food.x;
        foodElement.classList.add('food');
        gameBoard.appendChild(foodElement);
    }

    function moveSnake() {
        const head = { x: snake[0].x + dx, y: snake[0].y + dy };

        // Verificar colisão com as bordas do tabuleiro
        if (head.x < 1 || head.x > 20 || head.y < 1 || head.y > 20) {
            gameOver();
            return;
        }

        // Verificar colisão com o próprio corpo
        if (snake.slice(1).some(segment => segment.x === head.x && segment.y === head.y)) {
            gameOver();
            return;
        }

        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
            score++; // Incrementa a pontuação ao comer a comida
            scoreDisplay.textContent = score; // Atualiza o elemento de pontuação no HTML
            food = generateFood();
        } else {
            snake.pop();
        }
    }

    function generateFood() {
        let newFood = {
            x: Math.floor(Math.random() * 20) + 1,
            y: Math.floor(Math.random() * 20) + 1
        };

        // Verificar se a comida foi gerada dentro da cobra
        while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
            newFood = {
                x: Math.floor(Math.random() * 20) + 1,
                y: Math.floor(Math.random() * 20) + 1
            };
        }

        return newFood;
    }

    function update() {
        moveSnake();
        draw();
    }

    gameInterval = setInterval(update, 100);

    document.addEventListener('keydown', e => {
        switch (e.key) {
            case 'ArrowUp':
            case 'w':
                if (dy === 0) {
                    dx = 0;
                    dy = -1;
                }
                break;
            case 'ArrowDown':
            case 's':
                if (dy === 0) {
                    dx = 0;
                    dy = 1;
                }
                break;
            case 'ArrowLeft':
            case 'a':
                if (dx === 0) {
                    dx = -1;
                    dy = 0;
                }
                break;
            case 'ArrowRight':
            case 'd':
                if (dx === 0) {
                    dx = 1;
                    dy = 0;
                }
                break;
        }
    });

    function gameOver() {
        clearInterval(gameInterval);
        // Redireciona para a página "Restart.html" com o score como parâmetro na URL
        window.location.href = `Restart.html?score=${score}`;
    }
});
