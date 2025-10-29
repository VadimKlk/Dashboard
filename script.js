const dashboardEl = document.getElementById('dashboard');
const cardTpl = document.getElementById('card-tpl');
const switchers = Array.from(document.querySelectorAll('.switch-btn'));

let state = {
  view: 'daily',
  data: null
};

init();

async function init(){
  await loadData();
  render();
  bindSwitchers();
}

async function loadData(){
  try{
    const res = await fetch('./data.json', {cache: 'no-store'});
    if(!res.ok) throw new Error('Не вдалося отримати data.json');
    state.data = await res.json();
  }catch(err){
    console.error(err);
    dashboardEl.innerHTML = `<p style="color:#ffb4b4">Помилка: ${err.message}</p>`;
  }
}

function bindSwitchers(){
  switchers.forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.view;
      if(v !== state.view){
        state.view = v;
        switchers.forEach(b => b.setAttribute('aria-pressed', String(b===btn)));
        render();
      }
    });
  });
}

function render(){
  if(!state.data) return;
  dashboardEl.innerHTML = '';
  const view = state.view;
  state.data.cards.forEach(card => {
    const node = cardTpl.content.cloneNode(true);
    const article = node.querySelector('.card');
    const header = node.querySelector('.card-header');
    const icon = node.querySelector('.icon');
    const title = node.querySelector('.card-title');
    const current = node.querySelector('.current');
    const previous = node.querySelector('.previous');

    header.style.background = card.bg;
    icon.src = card.icon;
    icon.alt = '';
    title.textContent = card.title;

    const tf = card.timeframes[view];
    current.textContent = `${tf.current}hrs`;
    previous.textContent = `Попередній період — ${tf.previous}hrs`;

    dashboardEl.appendChild(node);
  });
}

export function addTask(task){
  console.log('addTask called with:', task);
}
