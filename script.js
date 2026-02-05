const yes = document.getElementById("yes");
const no = document.getElementById("no");
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const celebration = document.getElementById("celebration");
const content = document.getElementById("content");
const reveals = document.querySelectorAll(".reveal");
const storyStart = document.getElementById("storyStart");
const sound = document.getElementById("celebrationSound");
const hearts = document.getElementById("hearts");

/* No button escape */
function escapeNo(){
  const x = Math.random() * (window.innerWidth - 220);
  const y = Math.random() * (window.innerHeight - 220);
  no.style.position = "fixed";
  no.style.left = `${x}px`;
  no.style.top = `${y}px`;
}
["mouseenter","touchstart","click"].forEach(e =>
  no.addEventListener(e, escapeNo)
);

/* Hearts */
function startHearts(){
  hearts.classList.remove("hidden");
  setInterval(()=>{
    const h = document.createElement("span");
    h.textContent = "💖";
    h.style.left = Math.random() * 100 + "vw";
    hearts.appendChild(h);
    setTimeout(()=>h.remove(),12000);
  },900);
}

/* Reveal */
function revealOnScroll(){
  const trigger = window.innerHeight * 0.85;
  reveals.forEach(el=>{
    if(el.getBoundingClientRect().top < trigger){
      el.classList.add("visible");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);

/* Fade audio */
function fadeOutAudio(){
  let vol = sound.volume;
  const fade = setInterval(()=>{
    vol -= 0.05;
    if(vol <= 0){
      sound.pause();
      sound.currentTime = 0;
      sound.volume = 0.9;
      clearInterval(fade);
    } else {
      sound.volume = vol;
    }
  },80);
}

/* YES FLOW */
yes.addEventListener("click",()=>{
  question.classList.add("hidden");
  answer.classList.remove("hidden");

  celebration.classList.remove("hidden");
  celebration.style.opacity = 1;
  sound.currentTime = 0;
  sound.volume = 0.9;
  sound.play();

  startHearts();

  setTimeout(()=>{
    celebration.style.opacity = 0;
    fadeOutAudio();
    setTimeout(()=>{
      celebration.classList.add("hidden");
      celebration.style.opacity = 1;
    },1000);
  },2000);

  setTimeout(()=>{
    content.classList.remove("hidden");
    storyStart.scrollIntoView({ behavior:"smooth", block:"center" });
    revealOnScroll();

    const handwritten = document.querySelector(".handwritten");
    setTimeout(()=>handwritten.classList.add("visible"),800);
  },1800);
});






