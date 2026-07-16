const tasks = [
  {
    id:1, topic:"Квадрат теңдеу", title:"Квадрат теңдеуді шешу", level:"Орта деңгей",
    problem:"\\(x^2-5x+6=0\\)",
    steps:[
      "Формула: \\(D=b^2-4ac\\)",
      "Коэффициенттер: \\(a=1,\\ b=-5,\\ c=6\\)",
      "Есептеу: \\(D=(-5)^2-4\\cdot1\\cdot6=1\\)",
      "Түбірлер: \\(x_1=\\frac{-5+1}{2}=-2,\\ x_2=\\frac{-5-1}{2}=-3\\)",
      "Жауабы: \\(x_1=-2,\\ x_2=-3\\)"
    ],
    checks:[
      {name:"Есеп шартының дұрыс түсінілуі",ok:true,detail:"Квадрат теңдеу дұрыс анықталған."},
      {name:"Формуланың дұрыс таңдалуы",ok:true,detail:"Дискриминант формуласы дұрыс алынған."},
      {name:"Сандардың формулаға қойылуы",ok:false,detail:"Түбірлер формуласында \\(-b\\) орнына \\(b\\) қолданылған."},
      {name:"Есептеу қадамдары",ok:true,detail:"Дискриминант дұрыс есептелген."},
      {name:"Соңғы жауаптың дұрыстығы",ok:false,detail:"Дұрыс түбірлер: 2 және 3."}
    ],
    correct:"\\(D=25-24=1\\)<br>\\(x_1=\\frac{5+1}{2}=3\\)<br>\\(x_2=\\frac{5-1}{2}=2\\)<br><b>Жауабы:</b> \\(x_1=3,\\ x_2=2\\)",
    tip:"Квадрат теңдеу формуласында \\(-b\\) таңбасын мұқият тексеріңіз."
  },
  {
    id:2, topic:"Функция", title:"Функцияның мәнін табу", level:"Жеңіл",
    problem:"\\(f(x)=x^2-4x+1,\\quad f(3)-ті\\ табыңыз\\)",
    steps:[
      "\\(f(3)=3^2-4+3+1\\)",
      "\\(f(3)=9-4+3+1\\)",
      "\\(f(3)=9\\)"
    ],
    checks:[
      {name:"Есеп шартының дұрыс түсінілуі",ok:true,detail:"x=3 мәнін функцияға қою қажет."},
      {name:"Формуланың дұрыс таңдалуы",ok:true,detail:"Функция өрнегі дұрыс алынған."},
      {name:"Сандардың формулаға қойылуы",ok:false,detail:"\\(-4x\\) өрнегіне x=3 дұрыс қойылмаған."},
      {name:"Есептеу қадамдары",ok:false,detail:"\\(-4\\cdot3=-12\\) болуы тиіс."},
      {name:"Соңғы жауаптың дұрыстығы",ok:false,detail:"Дұрыс жауап -2."}
    ],
    correct:"\\(f(3)=3^2-4\\cdot3+1=9-12+1=-2\\)<br><b>Жауабы:</b> \\(-2\\)",
    tip:"Айнымалы кездесетін әр орынға берілген санды қою керек."
  },
  {
    id:3, topic:"Прогрессия", title:"Арифметикалық прогрессия", level:"Орта деңгей",
    problem:"\\(a_1=4,\\ d=3.\\ a_{10}-ды\\ табыңыз\\)",
    steps:[
      "Формула: \\(a_n=a_1+nd\\)",
      "\\(a_{10}=4+10\\cdot3\\)",
      "\\(a_{10}=34\\)"
    ],
    checks:[
      {name:"Есеп шартының дұрыс түсінілуі",ok:true,detail:"Оныншы мүшені табу керек."},
      {name:"Формуланың дұрыс таңдалуы",ok:false,detail:"Дұрыс формула: \\(a_n=a_1+(n-1)d\\)."},
      {name:"Сандардың формулаға қойылуы",ok:false,detail:"n-1 орнына n қолданылған."},
      {name:"Есептеу қадамдары",ok:true,detail:"Берілген қате формула бойынша есептеу дұрыс."},
      {name:"Соңғы жауаптың дұрыстығы",ok:false,detail:"Дұрыс жауап 31."}
    ],
    correct:"\\(a_{10}=4+(10-1)\\cdot3=4+27=31\\)<br><b>Жауабы:</b> \\(31\\)",
    tip:"Арифметикалық прогрессия формуласындағы \\(n-1\\) бөлігін ұмытпаңыз."
  },
  {
    id:4, topic:"Координаталық геометрия", title:"Кесіндінің ортасы", level:"Орта деңгей",
    problem:"\\(A(2;1),\\ B(6;5).\\ M\\ нүктесін\\ табыңыз\\)",
    steps:[
      "\\(M\\left(\\frac{6-2}{2};\\frac{5-1}{2}\\right)\\)",
      "\\(M(2;2)\\)"
    ],
    checks:[
      {name:"Есеп шартының дұрыс түсінілуі",ok:true,detail:"Кесіндінің орта нүктесін табу керек."},
      {name:"Формуланың дұрыс таңдалуы",ok:false,detail:"Координаталар азайтылмайды, қосылады."},
      {name:"Сандардың формулаға қойылуы",ok:false,detail:"Дұрыс: \\((2+6)/2\\) және \\((1+5)/2\\)."},
      {name:"Есептеу қадамдары",ok:true,detail:"Қате формула бойынша есептеу дұрыс."},
      {name:"Соңғы жауаптың дұрыстығы",ok:false,detail:"Дұрыс нүкте M(4;3)."}
    ],
    correct:"\\(M\\left(\\frac{2+6}{2};\\frac{1+5}{2}\\right)=M(4;3)\\)",
    tip:"Кесіндінің ортасы екі координатаның арифметикалық ортасы арқылы табылады."
  },
  {
    id:5, topic:"Тригонометрия", title:"Тригонометриялық өрнек", level:"Орта деңгей",
    problem:"\\(\\sin 30^\\circ+\\cos 60^\\circ\\)",
    steps:[
      "\\(\\sin30^\\circ=\\frac12\\)",
      "\\(\\cos60^\\circ=\\frac12\\)",
      "\\(\\frac12+\\frac12=1\\)"
    ],
    checks:[
      {name:"Есеп шартының дұрыс түсінілуі",ok:true,detail:"Екі тригонометриялық мәнді қосу керек."},
      {name:"Формуланың дұрыс таңдалуы",ok:true,detail:"Негізгі бұрыштардың мәндері дұрыс."},
      {name:"Сандардың формулаға қойылуы",ok:true,detail:"Мәндер дұрыс қойылған."},
      {name:"Есептеу қадамдары",ok:true,detail:"Қосу дұрыс орындалған."},
      {name:"Соңғы жауаптың дұрыстығы",ok:true,detail:"Жауап 1."}
    ],
    correct:"\\(\\sin30^\\circ+\\cos60^\\circ=\\frac12+\\frac12=1\\)",
    tip:"Кейде ЖИ шешімі толық дұрыс болады. Әр есептен міндетті түрде қате іздемеңіз."
  }
];

let currentTask = 0;
let checkingStarted = false;
const titles = {
  home:["Басты бет","Математикалық шешімді тексерудің жаңа тәсілі"],
  checker:["ЖИ жауабын тексеру","Шешімді кезең-кезеңімен талдау"],
  tasks:["Тапсырмалар","10-сынып бағдарламасына сай интерактивті есептер"],
  history:["Тексеру тарихы","Орындалған тапсырмалар мен нәтижелер"],
  guide:["Нұсқаулық","ЖИ жауабын дұрыс тексеру алгоритмі"],
  about:["Жоба туралы","Ғылыми жобаның авторлық цифрлық өнімі"]
};

function showPage(name){
  document.querySelectorAll(".page").forEach(x=>x.classList.remove("active"));
  document.getElementById("page-"+name).classList.add("active");
  document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.page===name));
  document.getElementById("pageTitle").textContent=titles[name][0];
  document.getElementById("pageSubtitle").textContent=titles[name][1];
  document.getElementById("sidebar").classList.remove("open");
  if(name==="history") renderHistory();
  if(name==="tasks") renderTasks();
  window.scrollTo({top:0,behavior:"smooth"});
}

document.querySelectorAll(".nav-item").forEach(btn=>btn.onclick=()=>showPage(btn.dataset.page));
document.querySelectorAll("[data-open]").forEach(btn=>btn.onclick=()=>showPage(btn.dataset.open));
document.getElementById("menuBtn").onclick=()=>document.getElementById("sidebar").classList.toggle("open");
document.getElementById("themeBtn").onclick=()=>document.body.classList.toggle("dark");

function typeset(){ if(window.MathJax?.typesetPromise) MathJax.typesetPromise(); }

function loadTask(index){
  currentTask=index;
  checkingStarted=false;
  const t=tasks[index];
  document.getElementById("problemTitle").textContent=t.title;
  document.getElementById("problemBox").innerHTML=t.problem;
  document.getElementById("levelPill").textContent=t.level;
  document.getElementById("solutionList").innerHTML=t.steps.map((s,i)=>`<div class="solution-step"><span class="step-num">${i+1}</span><div>${s}</div></div>`).join("");
  document.getElementById("checkSteps").innerHTML=t.checks.map((c,i)=>`
    <div class="check-step" data-check="${i}">
      <div><b>${i+1}. ${c.name}</b><div class="step-detail">${c.detail}</div></div>
      <span class="status">Тексеру</span>
    </div>`).join("");
  document.getElementById("resultCard").classList.add("hidden");
  document.getElementById("tipCard").classList.add("hidden");
  document.getElementById("nextTaskBtn").classList.add("hidden");
  document.getElementById("startCheckBtn").classList.remove("hidden");
  document.getElementById("hintCard").innerHTML="<b>Кеңес</b><p>Әр қадамдағы формула мен таңбаларды мұқият тексеріңіз.</p>";
  document.querySelectorAll(".check-step").forEach(el=>el.onclick=()=>el.classList.toggle("open"));
  typeset();
}

document.getElementById("startCheckBtn").onclick=()=>{
  checkingStarted=true;
  const t=tasks[currentTask];
  document.querySelectorAll(".check-step").forEach((el,i)=>{
    const c=t.checks[i];
    el.classList.add(c.ok?"done":"error","open");
    const status=el.querySelector(".status");
    status.textContent=c.ok?"✓ Дұрыс":"✕ Қате";
    status.className="status "+(c.ok?"ok":"bad");
  });
  document.getElementById("correctSolution").innerHTML=t.correct;
  document.getElementById("tipText").textContent=t.tip;
  document.getElementById("resultCard").classList.remove("hidden");
  document.getElementById("tipCard").classList.remove("hidden");
  document.getElementById("nextTaskBtn").classList.remove("hidden");
  document.getElementById("startCheckBtn").classList.add("hidden");
  saveHistory(t);
  typeset();
};

document.getElementById("newTaskBtn").onclick=()=>{
  loadTask((currentTask+1)%tasks.length);
};
document.getElementById("nextTaskBtn").onclick=()=>{
  loadTask((currentTask+1)%tasks.length);
  window.scrollTo({top:0,behavior:"smooth"});
};

function renderTasks(){
  const grid=document.getElementById("taskGrid");
  grid.innerHTML=tasks.map((t,i)=>`
    <div class="task-card">
      <div class="task-card-top"><span class="topic-tag">${t.topic}</span><span class="level-pill">${t.level}</span></div>
      <h4>${t.title}</h4>
      <p>${t.problem}</p>
      <button class="btn primary" data-task="${i}">Тапсырманы ашу</button>
    </div>`).join("");
  grid.querySelectorAll("[data-task]").forEach(btn=>btn.onclick=()=>{
    loadTask(Number(btn.dataset.task));
    showPage("checker");
  });
  const history=JSON.parse(localStorage.getItem("mathaiHistory")||"[]");
  document.getElementById("completedCount").textContent=new Set(history.map(x=>x.id)).size;
  typeset();
}

function saveHistory(t){
  const history=JSON.parse(localStorage.getItem("mathaiHistory")||"[]");
  const errors=t.checks.filter(x=>!x.ok).length;
  history.unshift({id:t.id,title:t.title,topic:t.topic,date:new Date().toLocaleString("kk-KZ"),score:5-errors+"/5"});
  localStorage.setItem("mathaiHistory",JSON.stringify(history.slice(0,20)));
}

function renderHistory(){
  const list=document.getElementById("historyList");
  const history=JSON.parse(localStorage.getItem("mathaiHistory")||"[]");
  if(!history.length){list.innerHTML='<div class="empty-state">Әзірге тексерілген тапсырма жоқ.</div>';return;}
  list.innerHTML=history.map(h=>`
    <div class="history-item">
      <div><div class="history-title">${h.title}</div><div class="history-meta">${h.topic} · ${h.date}</div></div>
      <div class="history-score">${h.score}</div>
      <button class="btn secondary small" data-history="${h.id}">Қайта ашу</button>
    </div>`).join("");
  list.querySelectorAll("[data-history]").forEach(btn=>btn.onclick=()=>{
    const idx=tasks.findIndex(x=>x.id===Number(btn.dataset.history));
    loadTask(idx);
    showPage("checker");
  });
}
document.getElementById("clearHistory").onclick=()=>{localStorage.removeItem("mathaiHistory");renderHistory();};

document.getElementById("makePrompt").onclick=()=>{
  const topic=document.getElementById("promptTopic").value;
  document.getElementById("promptResult").textContent=
`Осы ${topic} тақырыбындағы есепті 10-сынып деңгейінде түсіндір.

Дайын жауапты бірден берме.
1. Есептің шартын талда.
2. Қолданылатын формуланы немесе ережені түсіндір.
3. Шешімді кезең-кезеңімен көрсет.
4. Әр қадамның себебін түсіндір.
5. Соңында жауапты басқа әдіспен тексер.
6. Мүмкін болатын қателерді жеке көрсет.`;
};
document.getElementById("copyPrompt").onclick=async()=>{
  await navigator.clipboard.writeText(document.getElementById("promptResult").textContent);
  document.getElementById("copyPrompt").textContent="Көшірілді ✓";
  setTimeout(()=>document.getElementById("copyPrompt").textContent="Мәтінді көшіру",1200);
};

loadTask(0);
renderTasks();
