document.querySelector(".watch button")?.addEventListener("click", event => {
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
      const score = index-missed.length;
      add("h2","正答率 "+Math.round(score/index*100)+"%（"+score+" / "+index+"）");
      add("p",missed.length?"間違えた表現を選んで復習しましょう。":"全問正解です。別の組み合わせにも挑戦できます。");
      for (const item of missed) {
        add("a",item.title+"　"+item.meaning+" →").href="/learn/"+item.slug;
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
