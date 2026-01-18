/* ================================
   SETUP
================================ */
const pageIds=["p1","p2","p3","p4","p5","p6","p7","p8","p9","p10"];
const pages={}; pageIds.forEach(id=>pages[id]=document.getElementById(id));

function showPage(id){
  pageIds.forEach(p=>pages[p].classList.remove("show"));
  pages[id].classList.add("show");
}

const sounds={
  confetti:document.getElementById("confettiSound"),
  smash:document.getElementById("smashSound")
};
function playSound(n){
  if(sounds[n]){
    sounds[n].currentTime=0;
    sounds[n].play().catch(()=>{});
  }
}

/* ================================
   CONFETTI
================================ */
const canvas=document.getElementById("confetti");
const ctx=canvas.getContext("2d");
function resize(){canvas.width=innerWidth;canvas.height=innerHeight;}
resize(); addEventListener("resize",resize);

function launchConfetti(count=200){
  const pieces=[];
  for(let i=0;i<count;i++){
    pieces.push({
      x:Math.random()*canvas.width,
      y:-20,
      s:Math.random()*6+4,
      vy:Math.random()*3+2,
      vx:(Math.random()-0.5)*2,
      c:`hsl(${Math.random()*360},100%,50%)`
    });
  }
  playSound("confetti");
  (function frame(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pieces.forEach(p=>{
      p.y+=p.vy; p.x+=p.vx;
      ctx.fillStyle=p.c;
      ctx.fillRect(p.x,p.y,p.s,p.s);
    });
    if(pieces.some(p=>p.y<canvas.height)) requestAnimationFrame(frame);
  })();
}

/* ================================
   DATA
================================ */
const players={
  "MARK NELSON":"GREEN",
  "ARMADA, GABRIEL": "RED",
  "CODINO, GERALD LIBID": "RED",
  "INOPIQUEZ, VINCE NYRON DASALLAS": "RED",
  "SARANZA, JHONDREW HAGAD": "RED",
  "ARLOS, HERNAN PAUL GEOGANGCO": "RED",
  "CAMILO, DANIEL CABEZUDO": "RED",
  "OCAMPO, DYWANE MALIBUNAS": "RED",
  "VERGARA, ALONZO TIMOTHY DELOS SANTOS": "RED",
  "ADLAWAN, JOHN YURIE TALACAY": "RED",
  "ESPAÑOLA, PRINCE NORMAN GORILLO": "RED",
  "SULTAN, ELIAN ARIZO": "RED",
  "BACANI, ALJUR NAVERA": "ORANGE",
  "DELA CRUZ, PRECIOUS ASHLEY CELINO": "ORANGE",
  "GRATIL, PRECIOUS LORAINE BATLE": "ORANGE",
  "SEPIDA, RYZEL ANN": "ORANGE",
  "BAILON, MARY GRACE HORTILANO": "ORANGE",
  "FONTAMILLAS, ROMAN ADRIAN MENDIOLA": "ORANGE",
  "YUMOL, JOHN VINCENT GAGAP": "ORANGE",
  "RAFAEL, FRANCHESKA MAE": "ORANGE",
  "BAINTO, MARIA ELLAINE GUERRERO": "ORANGE",
  "MANGUBAT, SUNNY DIOQUINO": "ORANGE",
  "BERNABE, JILLIAN EVE ACUTINA": "ORANGE",
  "BOLAMBAO, ERICA ALEXIS BELON": "GREEN",
  "LINGON, RACHEL ANN KATE NAGRAMA": "GREEN",
  "SINOY, KIER CACHO": "GREEN",
  "DIMAAMPAO, AL-JUNAID MACAPUNDAG": "GREEN",
  "AUSTRIA, RICHZEL BARRIOS": "GREEN",
  "CAMAYANG, JHASMINE KHEY SERRANO": "GREEN",
  "ZAPANTA, FRANCHESCA NICOLE OBRADO": "GREEN",
  "SEGARRA, MELISSA JANE PATAC": "GREEN",
  "RIVADELO, DIAN ISABEL ORCAS": "GREEN",
  "MAYCO, JUSTIN EMMANUEL EVANGELISTA": "GREEN",
  "CULLANO, KEITH LORAINE ENRIQUEZ": "GREEN",
  "BALONTONG, MARIA ISABEL GALLEGO": "YELLOW",
  "GALANG, JOHN MARK NICOLAS": "YELLOW",
  "PACHECO, JAHZIEL FLORES": "YELLOW",
  "VERGARA, ERNANI CELESTE": "YELLOW",
  "ANGELES, YURI JAYNS PETILOS": "YELLOW",
  "BASCO, RAIAH SEIH FRANCISCO": "YELLOW",
  "ESPIRITU, MATHEW SELWYN SAMONTE": "YELLOW",
  "RAVELO, JOHN MARC SABLAS": "YELLOW",
  "ABELLERA, YUNA CHLOE FERRER": "YELLOW",
  "CLARITO, KASHMIR NHICKA ARCONADA": "YELLOW",
  "MAAGAD, AIR JUMONG RELOJ": "YELLOW",
  "ARO, RHIANNE SOLIDUM": "BLUE",
  "GARONG, CASSANDRA MARGARET SANTOS": "BLUE",
  "TRIMOR, JORDAN MICHAEL PANGANIBAN": "BLUE",
  "ROM, KACEY OBEJAS": "BLUE",
  "ALARCON, GABRIEL JOHN CRUZANA": "BLUE",
  "BUENO, DENNIELA VILLA": "BLUE",
  "MAGDAONG, ROI MATIAS": "BLUE",
  "VELA, JIMUEL IVAN CABANDONG": "BLUE",
  "ALFIGURA, TRISH KATELEEN TABAGAN": "BLUE",
  "BIÑAS, LEA MARIE AZURIN": "BLUE",
  "IBATUAN, JHANZEL LORRAINE MALABATUAN": "BLUE",
  "MASBUD, JASMINE CALSA": "BROWN",
  "SAN PASCUAL, RHYS JERRELL VARGAS": "BROWN",
  "DELLOMES, CHARLES STEFEN RAOTRAOT": "BROWN",
  "PWU, SKYE AISHA": "BROWN",
  "RITO., REYMARK DELA CRUZ": "BROWN",
  "VICENCIO, RUELA ARIELLE JAVIER": "BROWN",
  "CARDONA, DARLEANNE ONG": "BROWN",
  "JAMILLA, RISHA MAE LIMUN": "BROWN",
  "MANIQUIS, GERALD FERNANDO": "BROWN",
  "MONREAL, SHARA NICOLE TAMAYO": "BROWN"

};

const themes={
  YELLOW:{title:"YELLOW - KASIGLAHAN",mascot:"images/yellow.png",
    stations:["UNANG ISTASYON: LAKAS NG BAYAN","PANGALAWANG ISTASYON: BAYANIHAN","IKATLONG ISTASYON: TALAS NG ISIPAN","IKA-APAT NA ISTASYON: KAPIT BISIG"],
    thanks:"THANK YOU FOR JOINING!"
  },
  GREEN:{title:"GREEN - MASIPAG",mascot:"images/green.png",
    stations:["UNANG ISTASYON: TALAS NG ISIPAN","PANGALAWANG ISTASYON: LAKAS NG BAYAN","IKATLONG ISTASYON: BAYANIHAN","IKA-APAT NA ISTASYON: KAPIT BISIG"],
    thanks:"GREEN FOR THE WIN!"
  },
  RED:{title:"RED - TAPANG",mascot:"images/red.png",
    stations:["UNANG ISTASYON: LAKAS NG BAYAN","PANGALAWANG ISTASYON: KAPIT BISIG","IKATLONG ISTASYON:BAYANIHAN","IKA-APAT NA ISTASYON: TALAS NG ISIPAN"],
    thanks:"SEE YOU MGA PULA!"
  },
  BROWN: {
    title: "BROWN - PAGKAMAKATAO",
    mascot: "images/IMG_5115-removebg-preview-removebg-preview.png",
    stations: ["UNANG ISTASYON: KAPIT BISIG","PANGALAWANG ISTASYON: BAYANIHAN","IKATLONG ISTASYON: LAKAS NG BAYAN","IKA-APAT NA ISTASYON: TALAS NG ISIPAN"],
    thanks: "KITA KITS MGA BROWNIES!"
  },
  BLUE: {
    title: "BLUE - KAPAYAPAAN",
    mascot: "images/blue.png",
    stations: ["UNANG ISTASYON: TALAS NG ISIPAN","PANGALAWANG ISTASYON: KAPIT BISIG","IKATLONG ISTASYON: LAKAS NG BAYAN","IKA-APAT NA ISTASYON: BAYANIHAN"],
    thanks: "KALMADO PARA MANALO!"
  },
  ORANGE: {
    title: "ORANGE - PAGKAMALIKHAIN",
    mascot: "images/orange.png",
    stations: ["UNANG ISTASYON: KAPIT BISIG","PANGALAWANG ISTASYON: LAKAS NG BAYAN","IKATLONG ISTASYON: TALAS NG ISIPAN","IKA-APAT NA ISTASYON: BAYANIHAN"],
    thanks: "MAG-ISIP! MAGLIKHA! MANALO!"
  }

};

let playerName="", playerTheme="";

/* ================================
   PAGE 1 – NAME
================================ */
saveName.onclick=()=>{
  const val=nameInput.value.replace(/\s+/g," ").trim().toUpperCase();
  if(!val) return alert("Please enter your name");
  preview.textContent=val;
  confirmModal.style.display="flex";
};

yes.onclick = () => {
  const name = document.getElementById("preview").textContent;

  // ❌ name NOT recognized
  if (!players[name]) {
    document.getElementById("confirmModal").style.display = "none";
    document.getElementById("nameErrorModal").style.display = "flex";
    return;
  }

  // ✅ name recognized
  playerName = name;
  playerTheme = players[name];

  document.getElementById("confirmModal").style.display = "none";
  showPage("p2");
  launchConfetti(150);
};

no.onclick=()=>{
  confirmModal.style.display="none";
};

const page2 = document.getElementById("p2");
const taraText = page2.querySelector(".tara-text");
const welcomeMain = page2.querySelector(".welcome-main");

document.getElementById("enterBtn").addEventListener("click", () => {
    showPage("p3"); // move to next page
});

// When Page 2 is shown, animate the text
function animatePage2() {
    taraText.style.opacity = 1;
    taraText.style.transform = "translateY(0)";
    welcomeMain.style.opacity = 1;
    welcomeMain.style.transform = "translateY(0)";
}

// Call this when you show page 2
pages.p2.addEventListener("transitionend", () => {
    animatePage2();
});

document.getElementById("saveName").addEventListener("click", () => {
  const input = document.getElementById("nameInput");
  const name = input.value.trim().toUpperCase();

  if (name.length === 0 || name.length > 40) {
    alert("Please enter a valid name");
    return;
  }

  document.getElementById("preview").textContent = name;
  document.getElementById("nameModal").style.display = "none";
  document.getElementById("confirmModal").style.display = "flex";
});

document.getElementById("nameErrorOk").addEventListener("click", () => {
  const modal = document.getElementById("nameErrorModal");
  const input = document.getElementById("nameInput");

  modal.style.display = "none";
  input.value = "";        // clear old name
  input.focus();           // cursor back to input
});

/* ================================
   PAGE 2
================================ */
enterBtn.onclick=()=>showPage("p3");

/* ================================
   GAME
================================ */
let tapCount=0;
const seq=["p4","p5","p6"];
function next(){
  if(tapCount<3){
    playSound("smash");
    showPage(seq[tapCount++]);
  }else{
    showPage("p7");
    applyTheme();
    launchConfetti(300);
  }
}
pages.p3.onclick=next;
tapBtn.onclick=e=>{e.stopPropagation();next();};
seq.forEach(p=>pages[p].onclick=next);

/* ================================
   THEME
================================ */
function applyTheme(){
  const t=themes[playerTheme];
  themeHeader.textContent=t.title;
  themeMascot.src=t.mascot;
  ticketMascot.src=t.mascot;
  ticketHeader.textContent=t.title;
  tName.textContent=playerName;
  ticketStations.innerHTML=t.stations.map(s=>`<div class="ticket-sub">${s}</div>`).join("");
  thankYouText.textContent=t.thanks;
}

to8.onclick=()=>showPage("p8");

/* ================================
   PAGE 9 / 10
================================ */
pages.p8.onclick=()=>{
  showPage("p9");
  setTimeout(()=>shotModal.style.display="flex",400);
};

ok.onclick=()=>{
  shotModal.style.display="none";
  ticket.classList.remove("hidden");
  launchConfetti(300);
  setTimeout(()=>{
    showPage("p10");
    launchConfetti(400);
  },10000);
};
