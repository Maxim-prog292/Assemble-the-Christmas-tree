'use strict';
(()=>{
const $=id=>document.getElementById(id), game=new TreeGame.Game(), ns='http://www.w3.org/2000/svg';
let active=false,gesture=null,ghost=null,suppressClick=null;
const names={assembly:['Собери ёлку','Поставь детали на свои места','Детали'],garland:['Намотай гирлянду','Перенеси четыре витка гирлянды на ветки','Гирлянда'],ready:['Ёлка наряжена!','Пора произнести волшебные слова',''],decorate:['Укрась по открытке','Посмотри на образец и найди место игрушкам','Игрушки'],topper:['Последний штрих','Надень звезду на макушку','Звезда'],complete:['С Новым годом!','Твоя праздничная открытка готова','']};
function icon(item){const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox',`0 0 ${item.w} ${item.h}`);svg.setAttribute('aria-hidden','true');TreeArt.use(svg,item.symbol,0,0,item.w,item.h);return svg;}
['hero-tree','sample-tree','dialog-tree'].forEach(id=>TreeArt.makeTree($(id),{reference:true}));
function selection(){document.querySelectorAll('.piece').forEach(n=>n.classList.toggle('selected',n.dataset.id===game.selected));document.querySelectorAll('.target').forEach(n=>{n.classList.toggle('hint',n.dataset.id===game.hint);/* Alpha boxes overlap: the selected piece owns the foreground hit area. */n.style.zIndex=n.dataset.id===game.selected?'2':'0';});}
function render(){
 const stage=game.stage, [title,instruction,tray]=names[stage];document.body.dataset.stage=stage;
 $('stage-title').textContent=title;$('stage-instruction').textContent=instruction;$('tray-title').textContent=tray;
 TreeArt.makeTree($('assembled-tree'),{placed:game.placed});$('tree-board').classList.toggle('is-lit',stage==='complete');
 $('tray').replaceChildren();$('targets').replaceChildren();
 for(const item of game.available){
  const b=document.createElement('button');b.className='piece';b.dataset.id=item.id;b.setAttribute('aria-label',item.name);b.append(icon(item));const label=document.createElement('span');label.textContent=item.name;b.append(label);
  b.addEventListener('pointerdown',e=>begin(e,item,b));b.addEventListener('click',()=>{if(suppressClick===item.id){suppressClick=null;return;}game.select(item.id);selection();$('feedback').textContent='Теперь коснись места на ёлке';});$('tray').append(b);
  const t=document.createElement('button');t.className='target';t.dataset.id=item.id;t.setAttribute('aria-label','Место: '+item.name);Object.assign(t.style,{left:(item.x+item.w/2)/5+'%',top:(item.y+item.h/2)/6.5+'%',transform:'translate(-50%,-50%)',width:item.w/5+'%',height:item.h/6.5+'%'});t.append(icon(item));t.addEventListener('click',()=>{if(game.selected)place(game.selected,item.id);else $('feedback').textContent='Сначала выбери деталь';});$('targets').append(t);
 }
 const total=TreeGame.items.filter(i=>i.stage===stage).length;const placed=TreeGame.items.filter(i=>i.stage===stage&&game.placed.has(i.id)).length;
 $('progress').textContent=total?`${placed} / ${total}`:'';$('parts-heading').hidden=['ready','complete'].includes(stage);$('lighting').hidden=stage!=='ready';$('finished').hidden=stage!=='complete';$('hint-button').hidden=['ready','complete'].includes(stage);$('undo-button').disabled=!game.history.length;
 document.querySelectorAll('[data-step]').forEach(n=>{const order=['assembly','decorate','topper','complete'];n.classList.toggle('active',n.dataset.step===stage);n.classList.toggle('done',order.indexOf(n.dataset.step)<order.indexOf(stage));});selection();
}
function place(id,target){const old=game.stage,result=game.place(id,target);if(result.ok){render();$('feedback').textContent=game.stage==='complete'?'Огоньки зажглись!':old!==game.stage?names[game.stage][1]:'На своём месте!';}else{selection();$('feedback').textContent=result.hint?'Нужное место подсвечено':'Попробуй другое место';const el=document.querySelector(`.piece[data-id="${id}"]`);if(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');}}}
function begin(e,item,source){if(e.button!==0)return;if(gesture&&e.pointerType==='mouse')clear();if(gesture)return;suppressClick=null;e.preventDefault();game.select(item.id);selection();$('feedback').textContent='Перенеси деталь или коснись её места';gesture={id:e.pointerId,item,source,x:e.clientX,y:e.clientY,drag:false};try{source.setPointerCapture(e.pointerId);}catch{}}
function clear(){const g=gesture;gesture=null;ghost?.remove();ghost=null;if(g){g.source.classList.remove('dragging');try{g.source.releasePointerCapture(g.id);}catch{}}return g;}
function end(e){if(!gesture||e.pointerId!==gesture.id)return;const g=clear();if(!g.drag)return;suppressClick=g.item.id;const r=$('tree-board').getBoundingClientRect();place(g.item.id,game.targetAt((e.clientX-r.left)/r.width*500,(e.clientY-r.top)/r.height*650));}
window.addEventListener('pointermove',e=>{const g=gesture;if(!g||e.pointerId!==g.id)return;if(e.pointerType==='mouse'&&e.buttons===0){end(e);return;}if(!g.drag&&Math.hypot(e.clientX-g.x,e.clientY-g.y)>6){g.drag=true;g.source.classList.add('dragging');ghost=icon(g.item);ghost.classList.add('drag-ghost');const r=$('tree-board').getBoundingClientRect();ghost.style.width=g.item.w/500*r.width+'px';ghost.style.height=g.item.h/650*r.height+'px';document.body.append(ghost);}if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';}},{capture:true});
window.addEventListener('pointerup',end,true);window.addEventListener('pointercancel',e=>{if(gesture?.id===e.pointerId)clear();},true);window.addEventListener('blur',clear);window.addEventListener('resize',clear);
function start(){clear();game.reset();active=true;document.body.dataset.phase='playing';$('welcome').hidden=true;$('workshop').hidden=false;render();$('feedback').textContent='Выбери деталь и её место';}
$('ignite-button').onclick=()=>{if(game.ignite()){render();$('feedback').textContent='Огоньки зажглись!';}};$('start-button').onclick=start;$('again-button').onclick=start;$('undo-button').onclick=()=>{clear();game.undo();render();$('feedback').textContent='Можно попробовать по-другому';};$('hint-button').onclick=()=>{game.showHint();selection();$('feedback').textContent='Подсвечено место выбранной детали';};
$('sample-button').onclick=()=>{clear();$('sample-dialog').showModal();};document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
})();
