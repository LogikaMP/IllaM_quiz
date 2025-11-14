// зчитуємо куки
// кількість правильних відповідей
// загальна кількість запитань

// розбиваємо куки на масив елементів
// перебираємо елементи
// розбиваємо елемент на ключ і значення
// якщо ключ - score, записуємо значення в змінну score
// якщо ключ - total, записуємо значення в змінну total

let score = document.querySelector(".score")
let total = document.querySelector(".total")
let cookie = document.cookie.split(";")
let answers = []
let stats = document.querySelector(".stats")
for (let i = 0; i<cookie.length; i++){
    let[name, value] = cookie [i].split('=')
    if(name.trim() == 'score'){
        score.innerHTML = value
    }
    if(name.trim() == 'total'){
        total.innerHTML = value
    }
    if (name.trim() == 'answers'){
        answers = value.split("/")
    }
}

anime({
    targets: ".res",
    translateX: ["-600%","-200%"],
    scale: [1,2],
    duration:1000,
    easing:"easeInCubic"
}).finished.then(function(){
    anime({
    targets: ".res1",
    translateX: ["1000%","0%"],
    scale:[1,2],
    opacity:[0,1],
    duration:1000,
    easing:"easeInCubic"
}).finished.then(function(){
    anime({
    targets: ".total",
    translateY: ["1000%","0%"],
    opacity:[0,1],
    scale:[1,2],
    duration:1000,
    easing:"easeInCubic"
}).finished.then(function(){
    anime({
    targets: ".score",
    translateY: ["-800%","0%"],
    scale:[1,2],
    duration:1000,
    easing:"easeInCubic"
}).finished.then(function(){
    // анімація блоків .op після їх створення
anime({
    targets: ".op",
    opacity: [0, 1],  
    easing:"easeInCubic", 
    duration:500,        // плавна поява
    delay: anime.stagger(200), // кожен наступний оп блочок появляється з затримкою
});

})
})
})
})

import { questions } from "./data.js"
for (let i = 0; i<questions.length; i++){
    let cols=[]
    for (let g = 0; g<4; g++){
        if(questions[i].ans[g] == questions[i].correct){
            cols.push("rgba(45, 219, 15, 0.81)")
        }
        else{
            cols.push("rgba(255, 255, 255, 1)")
        }
        if(answers[i] == questions[i].ans[g] && answers[i] != questions[i].correct){
            cols[g] = "rgba(255, 5, 5, 0.84)"
        }
    }
    stats.innerHTML+=`<div class="card-qw op" >
      <div class="qw">${questions[i].qw}</div>
      <div class="ans" style="background:${cols[0]};">${questions[i].ans[0]}</div>
      <div class="ans" style="background:${cols[1]};">${questions[i].ans[1]}</div>
      <div class="ans" style="background:${cols[2]};">${questions[i].ans[2]}</div>
      <div class="ans" style="background:${cols[3]};">${questions[i].ans[3]}</div>
    </div>`
}
// підключаємось до події завантаження сторінки для анімації результату
window.onload = function(){
    // відображаємо результат у відповідні елементи
    

    // анімація результату


    // анімація кількості запитань

            // анімація кількості правильних відповідей по завершенню анімації total

}