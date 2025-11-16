let a = document.querySelector(".a")
let s = document.querySelector(".s")
let d = document.querySelector(".d")
let f = document.querySelector(".f")
let g = document.querySelector(".g")
let h = document.querySelector(".h")
let j = document.querySelector(".j")
let k = document.querySelector(".k")
let w = document.querySelector(".w")


a.addEventListener("click", ()=>{
    let audio = new Audio("./sounds/c.mp3")
    audio.play()
})
s.addEventListener("click", ()=>{
    let audio = new Audio("./sounds/do.mp3")
    audio.play()
})
d.addEventListener("click", ()=>{
    let audio = new Audio("./sounds/g6.mp3")
    audio.play()
})
f.addEventListener("click", ()=>{
    let audio = new Audio("./sounds/4.mp3")
    audio.play()
})
g.addEventListener("click", ()=>{
    let audio = new Audio("./sounds/5.mp3")
    audio.play()
})
h.addEventListener("click", ()=>{
    let audio = new Audio("./sounds/re.mp3")
    audio.play()
})
j.addEventListener("click", ()=>{
    let audio = new Audio("./sounds/si.mp3")
    audio.play()
})
k.addEventListener("click", ()=>{
    let audio = new Audio("./sounds/sol.mp3")
    audio.play()
})



window.addEventListener("keydown", (w)=>{
if(w.key == "a"){
    let audio = new Audio("./sounds/c.mp3")
    audio.play()
}
else if(w.key == "s"){
    let audio = new Audio("./sounds/do.mp3")
    audio.play()
}
else if(w.key == "d"){
   let audio = new Audio("./sounds/g6.mp3")
    audio.play()
}
else if(w.key == "f"){
    let audio = new Audio("./sounds/4.mp3")
    audio.play()
}
else if(w.key == "g"){
    let audio = new Audio("./sounds/5.mp3")
    audio.play()
}
else if(w.key == "h"){
    let audio = new Audio("./sounds/re.mp3")
    audio.play()
}
else if(w.key == "j"){
    let audio = new Audio("./sounds/si.mp3")
    audio.play()
}
else if(w.key == "k"){
    let audio = new Audio("./sounds/sol.mp3")
    audio.play()
}
})