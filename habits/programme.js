const requested=new URLSearchParams(location.search).get('track');
const track=Object.hasOwn(habitTracks,requested)?requested:'classic';
const {name:trackName,intro,habits,link}=habitTracks[track];
const key='strengthlab-seven-habits-v1'+(track==='classic'?'':':'+track);
document.querySelector('#track-name').textContent=trackName;
document.querySelector('#track-intro').textContent=intro;
document.querySelector('#track-links a[data-track="'+track+'"]').setAttribute('aria-current','page');
const back=document.querySelector('#coaching-link');
back.href=link[0];back.textContent=link[1];
const targetFor=kind=>typeof kind==='number'?kind:kind==='Weekly'?3:7;
const week=document.querySelector('#week');
const title=document.querySelector('#weekTitle');
const ladder=document.querySelector('#ladder');
const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const shift=(d,n)=>{const date=new Date(d+'T12:00:00');date.setDate(date.getDate()+n);return dateKey(date)};
const label=d=>new Date(d+'T12:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
let state={history:[],queue:[],active:null};
let choices=[];
let storageError=false;
try{
  const saved=localStorage.getItem(key);
  if(saved)state=JSON.parse(saved);
}catch{storageError=true}
function save(value){
  state=value;
  try{localStorage.setItem(key,JSON.stringify(state));storageError=false}catch{storageError=true}
  render();
}
function el(tag,text='',cls=''){
  const n=document.createElement(tag);
  n.textContent=text;
  if(cls)n.className=cls;
  return n;
}
function button(text,action,cls=''){
  const n=el('button',text,cls);
  n.type='button';
  n.onclick=action;
  return n;
}
function passed(id,log){
  if(habits[id][1]==='Treats')return log?.count!==undefined&&log.count<=4;
  return (log?.days?.length??0)>=targetFor(habits[id][1]);
}
function render(){
  const today=dateKey(new Date());
  const core=state.history.filter(item=>!item.practice);
  const practice=core.length>=6;
  const active=state.active;
  const finished=practice&&!state.queue.length;
  const step=Math.min(core.length,5);
  const last=core.at(-1)?.ids??[];
  const uses=id=>core.filter(item=>item.ids.includes(id)).length;
  document.querySelector('#heroWeek').textContent=finished?'Block complete':practice?'Practice week':'Week '+(step+1)+' of 6';
  week.replaceChildren();
  const add=(text,cls='intro')=>week.append(el('p',text,cls));
  if(storageError)add('This browser could not save your progress.','error');
  title.textContent=finished?'You’ve finished the block':active?'Log your habits':practice?'Start a practice week':'Choose your three habits';
  if(finished){
    add('Look back at the habits that fit your week and keep using the ones that help.');
  }else if(!active){
    if(practice){
      const item=state.queue[0];
      add(habits[item.id][0]+' · Practice week '+(3-item.left)+' of 2');
      add('Focus on the habit that missed its target. Note what helped you this time.');
    }else{
      add('Pick three to work on over the next seven days.');
      habits.forEach(([name],id)=>{
        const selected=choices.includes(id);
        const reason=last.includes(id)?'Picked last week':uses(id)>=4?'Used four times':'';
        const option=button(name+' · '+(reason||habits[id][step+2]),()=>{
          choices=selected?choices.filter(x=>x!==id):[...choices,id];
          render();
          document.getElementById('choose-'+id)?.focus();
        },'choice');
        option.id='choose-'+id;
        option.setAttribute('aria-pressed',selected);
        option.disabled=Boolean(reason)||(!selected&&choices.length===3);
        week.append(option);
      });
    }
    const start=button('Start this week',()=>{
      const ids=practice?[state.queue[0].id]:choices;
      choices=[];
      save({...state,active:{ids,logs:{},start:today,end:shift(today,6),practice}});
    },'primary');
    start.disabled=!practice&&choices.length!==3;
    week.append(start);
  }else{
    add(label(active.start)+' to '+label(active.end));
    for(const id of active.ids){
      const [name,kind]=habits[id];
      const log=active.logs[id]??{};
      const card=el('section','','habit');
      card.append(el('h3',name),el('p',active.practice?'Try a cue from the first six weeks that fits this week.':habits[id][step+2],'muted'));
      const update=(value,focus)=>{
        save({...state,active:{...active,logs:{...active.logs,[id]:value}}});
        document.getElementById(focus)?.focus();
      };
      if(kind==='Treats'){
        const field=el('label','Treats so far this week ');
        const input=el('input');
        input.id='treats';
        input.type='number';input.min='0';input.step='1';
        input.value=log.count??'';
        input.onchange=()=>{
          if(input.value===''){update({},'treats');return}
          if(input.validity.valid)update({count:Number(input.value)},'treats');
        };
        field.append(input);card.append(field);
      }else{
        const count=log.days?.length??0;
        card.append(el('p',count+' of '+targetFor(kind)+(kind==='Weekly'?' workouts':' days')));
        const grid=el('div','','days');
        for(let offset=0;offset<7;offset++){
          const day=shift(active.start,offset);
          const checked=log.days?.includes(day)??false;
          const tickId='tick-'+id+'-'+offset;
          const tick=button(label(day),()=>{
            const days=log.days??[];
            update({days:checked?days.filter(x=>x!==day):[...days,day]},tickId);
          });
          tick.id=tickId;
          tick.disabled=day>today;
          tick.setAttribute('aria-pressed',checked);
          grid.append(tick);
        }
        card.append(grid);
      }
      week.append(card);
    }
    if(today>active.end){
      week.append(button('Finish this week',()=>{
        const missed=active.ids.filter(id=>!passed(id,active.logs[id]));
        const queue=state.queue.map(item=>({...item}));
        if(active.practice){
          queue[0].left--;
          if(!queue[0].left)queue.shift();
        }else{
          queue.push(...missed.map(id=>({id,left:2})));
        }
        save({history:[...state.history,{...active,missed}],queue,active:null});
        title.tabIndex=-1;title.focus();
      },'primary'));
    }else add('Finish this week from '+label(shift(active.end,1))+'.','muted message');
  }
  const rows=habits.map(([name],id)=>{
    const li=el('li',name);
    li.append(el('small','Picked '+uses(id)+' of 4 times in the main block.'));
    const thread=el('details');
    thread.append(el('summary','See the six-week thread'));
    const list=el('ol');
    for(const cue of habits[id].slice(2))list.append(el('li',cue));
    thread.append(list);li.append(thread);
    return li;
  });
  ladder.replaceChildren(...rows);
  const extra=state.queue.reduce((n,item)=>n+item.left,0);
  document.querySelector('#practice').textContent=extra+' practice weeks due. Each missed target in the first six weeks adds two weeks on that habit.';
}
render();
window.addEventListener('focus',render);
window.addEventListener('storage',event=>{
  if(event.key===key&&event.newValue){
    try{state=JSON.parse(event.newValue);choices=[];render()}catch{storageError=true}
  }
});
