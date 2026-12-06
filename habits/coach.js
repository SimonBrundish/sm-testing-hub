const athletes = [
  {name:'Alex (sample)', track:'Youth tennis', week:3, practice:2, scenario:'spike',
    sleep:[8,8.5,7,8,null,8.5,9,7.5,8,8.5,8,7,8,9],
    habits:[['Sort tennis bag after playing',1,2],['Pack a drink for tennis',2,2],['Plan bedtime',3,4]]},
  {name:'Morgan (sample)', track:'Youth tennis', week:2, practice:0, scenario:'steady',
    sleep:[9,8.5,9,8.75,9,null,8.75,9,8,8.5,9,8.5,null,9],
    habits:[['Sort tennis bag after playing',2,2],['Pack a drink for tennis',1,2],['Pack a snack for after tennis',1,2]]},
  {name:'Jamie (sample)', track:'Youth tennis', week:5, practice:4, scenario:'gap',
    sleep:[7,6.75,7.5,null,7,8,7.5,7,7,6.5,null,7.5,8,7],
    habits:[['Pick a movement focus before court',1,2],['Complete a planned tennis fitness session',1,2],['Write down one thing I learned after tennis',2,2]]}
];
const roster = document.querySelector('#roster');
const search = document.querySelector('#athlete-search');
const windowSelect = document.querySelector('#window');
let active = athletes[0];

function el(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderRoster() {
  const query = search.value.trim().toLowerCase();
  const matches = athletes.filter(athlete => (athlete.name + ' ' + athlete.track).toLowerCase().includes(query));
  const buttons = matches.map(athlete => {
    const button = el('button', athlete.name);
    button.type = 'button';
    button.className = 'choice';
    button.append(el('small', athlete.track));
    button.setAttribute('aria-pressed', athlete === active);
    button.addEventListener('click', () => {
      active = athlete;
      renderProfile();
      for (const item of roster.querySelectorAll('button')) item.setAttribute('aria-pressed', item === button);
    });
    return button;
  });
  roster.replaceChildren(...(buttons.length ? buttons : [el('p','No athletes match.')]));
}

function average(values, suffix='') {
  const recorded = values.filter(value => typeof value === 'number');
  if (!recorded.length) return '·';
  return (recorded.reduce((sum, value) => sum + value, 0) / recorded.length).toFixed(1) + suffix;
}

function renderProfile() {
  const length = Number(windowSelect.value);
  const sleep = active.sleep.slice(0,length);
  const sessions = SMWorkload.sample(active.scenario);
  const effort = sessions.slice(0,length).map(session => session?.rpe);
  document.querySelector('#workload').innerHTML = SMWorkload.panel(sessions);
  document.querySelector('#profile-name').textContent = active.name;
  document.querySelector('#profile-track').textContent = active.track;
  const summaries = [
    ['Average sleep', average(sleep,' h')],
    ['Average session RPE', average(effort)],
    ['Days checked in', sleep.filter((value,index) => value != null || effort[index] != null).length + ' / ' + length]
  ];
  document.querySelector('#summary').replaceChildren(...summaries.map(([label,value]) => {
    const card = el('article');
    card.append(el('span',label),el('strong',value));
    return card;
  }));
  document.querySelector('#daily').replaceChildren(...sleep.map((value,index) => {
    const date = new Date();
    date.setDate(date.getDate() - index);
    const heading = el('th', date.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}));
    heading.scope = 'row';
    const row = el('tr');
    row.append(heading,el('td',value == null ? '·' : value + ' h'),el('td',effort[index] === 'rest' ? 'Rest day' : (effort[index] ?? '·')));
    return row;
  }));
  document.querySelector('#habit-week').textContent = 'Week ' + active.week + ' of 6';
  document.querySelector('#habit-progress').replaceChildren(...active.habits.map(([name,done,target]) => {
    const item = el('li', name + ' · ' + done + ' of ' + target);
    const bar = el('progress');
    bar.max = target;
    bar.value = done;
    bar.setAttribute('aria-label',name);
    item.append(bar);
    return item;
  }));
  document.querySelector('#queued').textContent = 'Practice weeks due: ' + active.practice;
}
search.addEventListener('input',renderRoster);
windowSelect.addEventListener('change',renderProfile);
renderRoster();
renderProfile();
