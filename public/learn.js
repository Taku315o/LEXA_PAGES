document.querySelector(".watch button")?.addEventListener("click", event => {
  document.querySelector("[data-thumbnail]")?.remove();
  track("scene_requested");
  const player = document.createElement("iframe");
  player.title = document.querySelector("h1").textContent;
  player.allow = "autoplay; encrypted-media; fullscreen";
  player.src = event.currentTarget.dataset.src;
  event.currentTarget.replaceWith(player);
});

function shuffled(list) {
  const copy = list.slice();
  for (let i = copy.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]] = [copy[j],copy[i]];
  }
  return copy;
}

function startQuiz() {
  track("quiz_started");
  const cards = JSON.parse(document.getElementById("cards").textContent);
  const questions = shuffled([0,1,2,3,4].flatMap(group =>
    shuffled(cards.filter(c=>c.group===group)).slice(0,3)));
  const box = document.getElementById("exercise");
  const missed = [];
  let index = 0;

  function add(tag,text) {
    const el = document.createElement(tag);
    el.textContent = text;
    box.append(el);
    return el;
  }

  function action(text,handler) {
    const button = add("button",text);
    button.className = "action";
    button.onclick = handler;
    button.focus();
  }

  function next() {
    box.replaceChildren();
    if (index===questions.length) {
      track("quiz_completed");
      const score = index-missed.length;
      add("h2","正答率 "+Math.round(score/index*100)+"%（"+score+" / "+index+"）");
      add("p",missed.length?"間違えた表現を選んで復習しましょう。":"全問正解です。別の組み合わせにも挑戦できます。");
      for (const item of missed) {
        add("a",item.title+"　"+item.meaning+" →").href="/learn/"+item.slug;
      }
      if(missed.length){
        const save=add("button","間違えた表現をCSVで保存 ↓");
        save.className="text-btn";
        save.onclick=()=>downloadCards(missed.map(c=>[c.title,c.meaning,c.en,c.ja]));
        add("p","保存したCSVはLEXAの自作単語帳に取り込めます。");
      }
      action("もう一度挑戦する",startQuiz);
      return;
    }
    const card = questions[index++];
    add("small","QUESTION　"+index+" / "+questions.length);
    const progress = add("progress","");
    progress.max=questions.length;
    progress.value=index;
    add("h2",card.title).lang="en";
    add("p",card.en).lang="en";
    const buttons = shuffled([card.meaning,...card.wrong]).map(answer=>{
      const choice = add("button",answer);
      choice.className="choice";
      choice.onclick=()=>{
        buttons.forEach(b=>b.disabled=true);
        const correct = answer===card.meaning;
        if(!correct) missed.push(card);
        add("strong",(correct?"正解！ ":"正解は ")+card.meaning);
        add("p",card.note);
        action(index===questions.length?"結果を見る":"次の問題 →",next);
      };
      return choice;
    });
    buttons[0].focus({preventScroll:true});
    box.scrollIntoView({block:"start"});
  }
  next();
}
document.getElementById("start")?.addEventListener("click",startQuiz);

const slug = document.querySelector("[data-page]").dataset.page;
function track(name) {
  if(navigator.globalPrivacyControl || navigator.doNotTrack==="1") return;
  fetch("/events/learn/"+name+"/"+slug,{method:"POST",credentials:"omit",referrerPolicy:"no-referrer",keepalive:true}).catch(()=>{});
}

function downloadCards(rows) {
  const lines=rows.map(row=>row.map(text=>'"'+text.replaceAll('"','""')+'"').join(","));
  const csv="\uFEFFterm,meaning,example,example_translation\r\n"+lines.join("\r\n")+"\r\n";
  const link=document.createElement("a");
  link.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  link.download="LEXA-"+slug+".csv";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),60000);
  track("csv_requested");
}

function practice() {
  const panel=document.getElementById("check");
  if(!panel)return;
  const {answer,wrong,note}=JSON.parse(document.getElementById("practice-data").textContent);
  for(const value of shuffled([answer,...wrong])){
    const button=document.createElement("button");
    button.textContent=value;
    button.className="choice";
    button.onclick=()=>{
      panel.querySelectorAll("button").forEach(b=>{
        b.disabled=true;
        if(b.textContent===answer)b.classList.add("correct");
      });
      document.getElementById("feedback").textContent=(value===answer?"正解！ ":"正解は「"+answer+"」。 ")+note;
      track("practice_answered");
    };
    panel.querySelector("#options").append(button);
  }
  panel.hidden=false;
}

function library() {
  function read(key) {
    const data=JSON.parse(localStorage.getItem("lexa.learn."+key)||"[]");
    return Array.isArray(data)?data.filter(x=>typeof x==="string"):[];
  }
  function write(key,items){
    localStorage.setItem("lexa.learn."+key,JSON.stringify(items));
  }
  const bookmark=document.getElementById("bookmark");
  if(bookmark){
    write("recent",[slug,...read("recent").filter(x=>x!==slug)].slice(0,6));
    function update(){
      const saved=read("saved").includes(slug);
      bookmark.textContent=saved?"★ 保存済み":"☆ あとで復習";
      bookmark.setAttribute("aria-pressed",String(saved));
    }
    update();
    bookmark.hidden=false;
    bookmark.onclick=()=>{
      const saved=read("saved");
      if(saved.includes(slug))write("saved",saved.filter(x=>x!==slug));
      else {write("saved",[slug,...saved]);track("bookmark_added");}
      update();
    };
    return;
  }
  const panel=document.getElementById("library");
  if(!panel)return;
  const tiles=new Map([...document.querySelectorAll("[data-lesson]")].map(a=>[a.dataset.lesson,a]));
  panel.hidden=true;
  for(const [key,label] of [["saved","あとで復習"],["recent","最近見た教材"]]){
    const box=document.getElementById(key);
    box.replaceChildren();
    const links=read(key).map(id=>tiles.get(id)).filter(Boolean);
    if(!links.length)continue;
    panel.hidden=false;
    const heading=document.createElement("strong");
    heading.textContent=label;
    box.append(heading);
    for(const tile of links){
      const link=document.createElement("a");
      link.href=tile.href;
      link.textContent=tile.querySelector("strong").textContent;
      box.append(link);
    }
  }
  const clear=document.getElementById("clear-recent");
  clear.hidden=!read("recent").length;
  clear.onclick=()=>{write("recent",[]);library();};
}

if(slug!=="test" && slug!=="hub") track("lesson_viewed");
practice();
window.addEventListener("pageshow",()=>{
  try {library();} catch { /* Storage may be disabled. */ }
});
const saveCard=document.getElementById("export");
if(saveCard){
  saveCard.hidden=false;
  saveCard.onclick=()=>downloadCards([JSON.parse(document.getElementById("phrase").textContent)]);
}
for(const say of document.querySelectorAll("[data-say]")){
  if(!window.speechSynthesis || !window.SpeechSynthesisUtterance)continue;
  say.hidden=false;
  say.onclick=()=>{
    const text=say.previousElementSibling.textContent.replace(/[→/]/g,". ");
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.lang="en-US";
    utterance.rate=.88;
    utterance.onerror=()=>{say.textContent="音声を再生できませんでした。もう一度試す";};
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
    track("audio_requested");
  };
}
document.querySelectorAll(".example details").forEach(detail=>detail.addEventListener("toggle",e=>{
  if(e.target.open)track("translation_revealed");
}));
document.querySelectorAll("[data-deck]").forEach(a=>a.addEventListener("click",()=>track("deck_clicked")));

document.querySelector("[data-thumbnail]")?.addEventListener("click", event=>{
  const button=event.currentTarget;
  const poster=document.querySelector(".poster");
  const image=new Image();
  image.referrerPolicy="no-referrer";
  image.alt="";
  image.onload=()=>{poster.prepend(image);button.remove();};
  image.onerror=()=>{button.textContent="画像を再読み込み";};
  image.src="https://i.ytimg.com/vi/"+button.dataset.thumbnail+"/mqdefault.jpg";
});

const finder=document.querySelector(".finder");
if(finder){
  const search=document.getElementById("lesson-search");
  const video=document.getElementById("only-video");
  const tiles=[...document.querySelectorAll("[data-keywords]")];
  const normalize=value=>value.normalize("NFKC").toLowerCase().replaceAll("’","'");
  function filter(){
    const words=normalize(search.value).trim().split(/\s+/);
    let count=0;
    for(const tile of tiles){
      const text=normalize(tile.textContent+" "+tile.dataset.keywords);
      tile.hidden=(video.checked && tile.dataset.kind!=="video") || !words.every(word=>text.includes(word));
      if(!tile.hidden)count++;
    }
    document.querySelectorAll("#lesson-groups a").forEach(link=>{
      const section=document.getElementById(link.hash.slice(1));
      link.hidden=section.hidden=!section.querySelector("[data-keywords]:not([hidden])");
    });
    document.getElementById("matches").textContent=count?count+"件":"見つかりません。検索条件を変えてください。";
  }
  search.oninput=video.onchange=filter;
  document.getElementById("reset-search").onclick=()=>{
    search.value="";
    video.checked=false;
    filter();
    search.focus();
  };
  finder.hidden=false;
  window.addEventListener("pageshow",filter);
}
