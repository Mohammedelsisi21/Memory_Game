let start = document.getElementById("start")
let myNameParent = document.getElementById("myNameParent")
let myName = document.getElementById("myname")
let submit = document.getElementById("submit")
let resultName = document.getElementById("resultName")

start.addEventListener("click", () => {
    myNameParent.style.top = "50%"
    submit.addEventListener("click",()=> {
        resultName.innerHTML = myName.value || "Player"
        myNameParent.style.top = "-50%"
            document.querySelector(".splash-screen").remove()
    })
})

duration = 1000

let memoryBlock = document.querySelector(".memory-game-block")

let memory = Array.from(memoryBlock.children)

let orderMemory = [...Array(memory.length).keys()]

shuffle(orderMemory)
memory.forEach((block, i) => {
    block.style.order = orderMemory[i]

    block.addEventListener("click", () => {
        block.classList.add("flip")
        let filterFlip = memory.filter(flipp => flipp.classList.contains("flip"))
        if(filterFlip.length === 2) {
            stopClick()

            checkbox(filterFlip[0],filterFlip[1])
        }
    })
})
function stopClick() {
    memoryBlock.classList.add("no-clicking")
    setTimeout(()=> {
        memoryBlock.classList.remove("no-clicking")
    },duration)
}
function checkbox(firstClick, secondClick) {
    let triesElement = document.querySelector(".tries span")

    if(firstClick.dataset.food === secondClick.dataset.food) {
        firstClick.classList.remove("flip")
        secondClick.classList.remove("flip")
        firstClick.classList.add("good-match")
        secondClick.classList.add("good-match")
        document.getElementById("accept").play()
    }else {
        triesElement.innerHTML = Number(triesElement.innerHTML) + 1
        setTimeout(()=>{
            firstClick.classList.remove("flip")
            secondClick.classList.remove("flip")
            document.getElementById("faill").play()
        },duration)
    }
}
function shuffle(arr) {
    let c = arr.length,
    t,r
    while(c > 0) {
        r = Math.floor(Math.random() * c)
        c--;
        t = arr[c]
        arr[c] = arr[r]
        arr[r] = t
    }
    return arr
}