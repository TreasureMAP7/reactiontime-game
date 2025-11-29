const start_btn = document.getElementById("start-btn");
const screen = document.getElementById("screen");
const start_modal = document.getElementById("start");
const score_modal = document.getElementById("score");
const counter = document.getElementById("counter");
const over_modal = document.getElementById("over");
const final_score = document.getElementById("final");
const best_score = document.getElementById("best");
const msg = document.getElementById("message");
const retry_btn = document.getElementById("retry-btn");



let game_started = false;
let ding = false;
let timer = 0;
let score = 0;
let best = (localStorage.getItem("best") == null) ? 0 : localStorage.getItem("best");

let interval = 0;
let ding_timer = 0;

let min_random = 60;
let max_random = 300;

start_btn.addEventListener("click", () => {
  start_modal.classList.add("hide");
  score_modal.classList.add("show");
  game_started = true;
  interval = Math.floor(Math.random() * max_random) + min_random;
});

retry_btn.addEventListener("click", () => {
  over_modal.classList.remove("show");
  score_modal.classList.add("show");
  game_started = true;
  timer = 0;
  score = 0;
  ding = false;
  ding_timer = 0;
  interval = Math.floor(Math.random() * max_random) + min_random;
});

screen.addEventListener("click", () => {
  if (ding) {
    score = score + 1;
    timer = 0;
    interval = Math.floor(Math.random() * max_random) + min_random;
  } else {
    game_started = false;
    score_modal.classList.remove("show");
    over_modal.classList.add("show");
    final_score.innerHTML = score;
    if (score > best) {
      best = score;
    }
    best_score.innerHTML = best;
    msg.innerHTML = "Too fast!"
    localStorage.setItem("best", best);
  }
});

function frame() {
  if (game_started) {
    timer = timer + 1;
    // console.log(timer);
    

    if (timer >= interval) {
      screen.style.backgroundColor = "var(--do)";
      ding = true;
      ding_timer = ding_timer + 1;
      console.log(ding_timer);
    } else {
      screen.style.backgroundColor = "var(--dont)";
      ding = false;
      ding_timer = 0;
    }

    if (ding_timer >= 30) {
      game_started = false;
      score_modal.classList.remove("show");
      over_modal.classList.add("show");
      final_score.innerHTML = score;
      if (score > best) {
        best = score;
      }
      best_score.innerHTML = best;
      msg.innerHTML = "Click ASAP!";
      localStorage.setItem("best", best);
    }

    counter.innerText = score;
  }

  requestAnimationFrame(frame);
}

requestAnimationFrame(frame)