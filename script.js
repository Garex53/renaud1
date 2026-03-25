const words = [
  {word:"GTA", clue:"Jeu RP"},
  {word:"MAFIA", clue:"Organisation criminelle"},
  {word:"POLICE", clue:"Force de l'ordre"},
  {word:"DISCORD", clue:"App communautaire"}
];

const size = 10;
let grid = [];
let solution = [];
let selected = null;
let timer = 0;
let interval;

function initGrid(){
  grid = Array(size).fill().map(()=>Array(size).fill(""));
  solution = Array(size).fill().map(()=>Array(size).fill(""));
}

function placeWord(word,row,col,h=true){
  for(let i=0;i<word.length;i++){
    if(h){
      solution[row][col+i]=word[i];
    } else {
      solution[row+i][col]=word[i];
    }
  }
}

function generate(){
  clearInterval(interval);
  timer=0;
  interval=setInterval(updateTimer,1000);

  initGrid();
  placeWord("POLICE",2,2,true);
  placeWord("GTA",1,4,false);
  placeWord("MAFIA",5,1,true);

  render();
  renderClues();
}

function render(){
  const gridEl = document.getElementById("grid");
  gridEl.innerHTML="";

  for(let r=0;r<size;r++){
    for(let c=0;c<size;c++){
      const input = document.createElement("input");
      input.maxLength=1;
      input.className="cell";

      input.onclick=()=>{
        document.querySelectorAll(".cell").forEach(e=>e.classList.remove("active"));
        input.classList.add("active");
        selected = {r,c,input};
      };

      input.addEventListener("input",()=>{
        let val = input.value.toUpperCase();
        input.value = val;

        if(solution[r][c] === val){
          input.classList.add("correct");
        } else {
          input.classList.remove("correct");
        }

        moveNext(r,c);
      });

      gridEl.appendChild(input);
    }
  }
}

function moveNext(r,c){
  let next = document.querySelectorAll(".cell")[(r*size)+c+1];
  if(next) next.focus();
}

function renderClues(){
  const list = document.getElementById("cluesList");
  list.innerHTML="";
  words.forEach(w=>{
    let li=document.createElement("li");
    li.textContent=w.clue;
    list.appendChild(li);
  });
}

function updateTimer(){
  timer++;
  let m = String(Math.floor(timer/60)).padStart(2,"0");
  let s = String(timer%60).padStart(2,"0");
  document.getElementById("timer").textContent = m+":"+s;
}

generate();
