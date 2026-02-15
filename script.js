function enterSite(){
    document.getElementById("intro").style.display="none";
    document.getElementById("main").classList.remove("hidden");
}

function toggleTheme(){
    document.body.classList.toggle("dark");
}

function toggleMusic(){
    const music=document.getElementById("bgMusic");
    music.paused?music.play():music.pause();
}

function openLetter(){
    document.querySelector(".envelope").classList.toggle("open");
}

function openImage(src){
    window.open(src);
}

/* Scroll Reveal */
window.addEventListener("scroll",()=>{
    document.querySelectorAll(".reveal").forEach(el=>{
        const pos=el.getBoundingClientRect().top;
        if(pos<window.innerHeight-100){
            el.classList.add("active");
        }
    });
});

/* Countdown (change to your anniversary date) */
const anniversary=new Date("2024-01-01");
setInterval(()=>{
    const now=new Date();
    const diff=now-anniversary;
    const days=Math.floor(diff/(1000*60*60*24));
    document.getElementById("countdown").innerText=
    days+" days loving you 💖";
},1000);

/* Game 1 */
const boxGame=document.getElementById("boxGame");
let winning=Math.floor(Math.random()*16);
for(let i=0;i<16;i++){
    const box=document.createElement("div");
    box.onclick=()=>{
        if(i===winning){
            box.innerText="💖";
            alert("You found my heart Sayang! I love you so much! 💕");
        } else {
            box.style.background="#eee";
        }
    };
    boxGame.appendChild(box);
}

/* Game 2 Memory */
const emojis=["💖","🌸","💕","💍","💖","🌸","💕","💍"];
emojis.sort(()=>0.5-Math.random());
const memoryGame=document.getElementById("memoryGame");
let first=null;

emojis.forEach(e=>{
    const card=document.createElement("div");
    card.innerText="";
    card.onclick=()=>{
        card.innerText=e;
        if(!first){ first=card; }
        else{
            if(first.innerText!==card.innerText){
                setTimeout(()=>{
                    first.innerText="";
                    card.innerText="";
                },500);
            }
            first=null;
        }
    };
    memoryGame.appendChild(card);
});
