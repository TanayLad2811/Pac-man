document.addEventListener("DOMContentLoaded", () => {
    const scoreDisplay = document.getElementById("score")
    const width = 28
    let score = 0
    const grid = document.querySelector(".grid")
    
    // Layout: 0-dots, 1-wall, 2-ghost lair, 3-power pellet, 4-empty
    const layout = [
        1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
        1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,
        1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1,
        1,3,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,3,1,
        1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1,
        1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,
        1,0,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,0,1,
        1,0,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,0,1,
        1,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,0,0,1,
        1,1,1,1,1,1,0,1,1,1,1,1,4,1,1,4,1,1,1,1,1,0,1,1,1,1,1,1,
        1,1,1,1,1,1,0,1,1,4,4,4,4,4,4,4,4,4,4,1,1,0,1,1,1,1,1,1,
        1,1,1,1,1,1,0,1,1,4,1,1,2,2,2,2,1,1,4,1,1,0,1,1,1,1,1,1,
        1,1,1,1,1,1,0,1,1,4,1,2,2,2,2,2,2,1,4,1,1,0,1,1,1,1,1,1,
        4,4,4,4,4,4,0,0,0,4,1,2,2,2,2,2,2,1,4,0,0,0,4,4,4,4,4,4,
        1,1,1,1,1,1,0,1,1,4,1,2,2,2,2,2,2,1,4,1,1,0,1,1,1,1,1,1,
        1,1,1,1,1,1,0,1,1,4,1,1,1,1,1,1,1,1,4,1,1,0,1,1,1,1,1,1,
        1,1,1,1,1,1,0,1,1,4,4,4,4,4,4,4,4,4,4,1,1,0,1,1,1,1,1,1,
        1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,
        1,0,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,0,1,
        1,0,1,1,1,1,0,1,1,0,0,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,0,1,
        1,3,0,0,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,0,0,3,1,
        1,1,0,0,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,0,0,1,1,
        1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,
        1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1,
        1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1,
        1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,
        1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
        1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1
    ]

    const squares = []

    function createBoard() {
        for (let i = 0; i < layout.length; i++) {
            const square = document.createElement("div")
            grid.appendChild(square)
            squares.push(square)

            if (layout[i] === 0) squares[i].classList.add("pac-dot")
            else if (layout[i] === 1) squares[i].classList.add("wall")
            else if (layout[i] === 2) squares[i].classList.add("ghost-lair")
            else if (layout[i] === 3) squares[i].classList.add("power-pellet")
        }
    }
    createBoard()

    // SAFE SPAWN LOGIC: 
    // This ensures Pac-Man spawns on the floor, not in a wall.
    let pacmanCurrentIndex = 602 
    let requestedDirection = null
    let currentDirection = null
    let currentRotation = 'to-right'
    squares[pacmanCurrentIndex].classList.add("pac-man")

    window.addEventListener("keydown", (e) => {
        switch (e.key) {
            case "ArrowLeft":  requestedDirection = -1; break;
            case "ArrowUp":    requestedDirection = -width; break;
            case "ArrowRight": requestedDirection = 1; break;
            case "ArrowDown":  requestedDirection = width; break;
        }
    })

    function movePacmanLogic() {
        if (requestedDirection !== null) {
            if (!squares[pacmanCurrentIndex + requestedDirection].classList.contains("wall")) {
                currentDirection = requestedDirection
                squares[pacmanCurrentIndex].classList.remove('to-left', 'to-up', 'to-right', 'to-down')
                if (currentDirection === -1) currentRotation = 'to-left'
                if (currentDirection === -width) currentRotation = 'to-up'
                if (currentDirection === 1) currentRotation = 'to-right'
                if (currentDirection === width) currentRotation = 'to-down'
            }
        }

        if (currentDirection !== null) {
            if (!squares[pacmanCurrentIndex + currentDirection].classList.contains("wall") &&
                !squares[pacmanCurrentIndex + currentDirection].classList.contains("ghost-lair")) {
                
                squares[pacmanCurrentIndex].classList.remove("pac-man", currentRotation)
                pacmanCurrentIndex += currentDirection
                squares[pacmanCurrentIndex].classList.add("pac-man", currentRotation)
            }
        }

        pacDotEaten()
        powerPelletEaten()
        checkForWin() // New win check based on visual pellets
        checkForGameOver()
    }
    setInterval(movePacmanLogic, 200)

    function pacDotEaten() {
        if (squares[pacmanCurrentIndex].classList.contains("pac-dot")) {
            score++
            scoreDisplay.innerHTML = score
            squares[pacmanCurrentIndex].classList.remove("pac-dot")
        }
    }

    function powerPelletEaten() {
        if (squares[pacmanCurrentIndex].classList.contains("power-pellet")) {
            score += 10
            scoreDisplay.innerHTML = score
            ghosts.forEach(ghost => ghost.isScared = true)
            setTimeout(() => ghosts.forEach(ghost => ghost.isScared = false), 10000)
            squares[pacmanCurrentIndex].classList.remove("power-pellet")
        }
    }

    class Ghost {
        constructor(className, startIndex, speed) {
            this.className = className; this.startIndex = startIndex;
            this.speed = speed; this.currentIndex = startIndex;
            this.isScared = false; this.timerId = NaN
        }
    }

    const ghosts = [
        new Ghost("blinky", 321, 250), new Ghost("pinky", 322, 400),
        new Ghost("inky", 349, 300), new Ghost("clyde", 350, 500),
    ]

    ghosts.forEach(ghost => {
        squares[ghost.currentIndex].classList.add(ghost.className, "ghost")
        moveGhost(ghost)
    })

    function moveGhost(ghost) {
        const directions = [-1, 1, width, -width]
        let direction = directions[Math.floor(Math.random() * directions.length)]
        ghost.timerId = setInterval(() => {
            if (!squares[ghost.currentIndex + direction].classList.contains("wall") && 
                !squares[ghost.currentIndex + direction].classList.contains("ghost")) {
                squares[ghost.currentIndex].classList.remove(ghost.className, "ghost", "scared-ghost")
                ghost.currentIndex += direction
                squares[ghost.currentIndex].classList.add(ghost.className, "ghost")
            } else direction = directions[Math.floor(Math.random() * directions.length)]

            if (ghost.isScared) squares[ghost.currentIndex].classList.add("scared-ghost")

            // GHOST RESPAWN LOGIC
            if (ghost.isScared && squares[ghost.currentIndex].classList.contains("pac-man")) {
                ghost.isScared = false
                squares[ghost.currentIndex].classList.remove(ghost.className, "ghost", "scared-ghost")
                // Teleport back to spawn point
                ghost.currentIndex = ghost.startIndex
                score += 100
                scoreDisplay.innerHTML = score
                squares[ghost.currentIndex].classList.add(ghost.className, "ghost")
            }
            checkForGameOver()
        }, ghost.speed)
    }

    function checkForGameOver() {
        if (squares[pacmanCurrentIndex].classList.contains("ghost") && 
            !squares[pacmanCurrentIndex].classList.contains("scared-ghost")) {
            ghosts.forEach(ghost => clearInterval(ghost.timerId))
            alert("GAME OVER"); location.reload()
        }
    }

    // NEW DYNAMIC WIN CHECK
    function checkForWin() {
        // Find all divs that still have the 'pac-dot' class
        const remainingDots = document.querySelectorAll('.pac-dot').length;
        const remainingPellets = document.querySelectorAll('.power-pellet').length;
        
        if (remainingDots === 0 && remainingPellets === 0) {
            ghosts.forEach(ghost => clearInterval(ghost.timerId))
            alert("MAZE CLEARED! YOU WIN!"); 
            location.reload()
        }
    }
})