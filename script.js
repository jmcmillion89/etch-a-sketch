function color(number) {
    if (number === 1) {
        return 'orange'
    }
    if (number === 2) {
        return 'red'
    }
    if (number === 3) {
        return 'green'
    }
    if (number === 4) {
        return 'yellow'
    }
    if (number === 5) {
        return 'blue'
    }
}


function drawGrids(numberOfGrids) {
    const gridsContainer = document.querySelector('.grids')
    gridsContainer.textContent = ""
    for (let i = 0; i < numberOfGrids; i++) {
        const newDiv = document.createElement("div");
        newDiv.classList.add("grid-column")
        gridsContainer.appendChild(newDiv)
    }
    const gridsColumn = document.querySelectorAll('.grid-column')
    gridsColumn.forEach((column) => {
        for (let i = 0; i < numberOfGrids; i++) {
            const newDiv = document.createElement("div");
            newDiv.classList.add("grid-row")
            column.appendChild(newDiv)
            newDiv.addEventListener('mouseover', (e) => {
                let random = Math.floor(Math.random() * 6)
                e.target.style.backgroundColor = color(random)
            })
        }
    })
}

const btn = document.querySelector('.changeSize')

btn.addEventListener('click', () => {
    let size = prompt('Enter size between 0-100')
    if (size <= 100) {
        drawGrids(size)
    }    
})

drawGrids(8)