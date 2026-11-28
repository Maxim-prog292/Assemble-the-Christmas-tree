(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.TreeGame=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const items=[
{id:'trunk',name:'Ствол',stage:'assembly',symbol:'tree-trunk',x:196.1905,y:490.3564,w:95.873,h:86.3281},
{id:'lower',name:'Нижние ветки',stage:'assembly',symbol:'tree-lower',x:37.4603,y:291.6748,w:424.4444,h:262.793},
{id:'middle',name:'Средние ветки',stage:'assembly',symbol:'tree-middle',x:83.4921,y:180.5908,w:329.8413,h:236.7676},
{id:'upper',name:'Верхние ветки',stage:'assembly',symbol:'tree-upper',x:131.746,y:133.3008,w:230.7937,h:152.9785},
{id:'tip',name:'Макушка',stage:'assembly',symbol:'tree-tip',x:190.4762,y:77.124,w:109.8413,h:72.3633},
{id:'garland-1',name:'Первый виток',stage:'garland',symbol:'garland-1',x:181.381,y:134.9961,w:137.5556,h:68.9727},
{id:'garland-2',name:'Второй виток',stage:'garland',symbol:'garland-2',x:140.4286,y:213.0723,w:218.5079,h:75.0029},
{id:'garland-3',name:'Третий виток',stage:'garland',symbol:'garland-3',x:98.2063,y:300.6699,w:302.9524,h:82.6201},
{id:'garland-4',name:'Четвёртый виток',stage:'garland',symbol:'garland-4',x:58.8413,y:404.7715,w:382.3175,h:88.6504},
{id:'red-ball',name:'Красный шар',stage:'decorate',symbol:'toy-red-ball',x:143,y:380,w:54,h:62},
{id:'blue-ball',name:'Полосатый шар',stage:'decorate',symbol:'toy-blue-ball',x:298,y:408,w:54,h:62},
{id:'icicle',name:'Сосулька',stage:'decorate',symbol:'toy-icicle',x:199,y:244,w:32,h:76},
{id:'bird',name:'Птичка',stage:'decorate',symbol:'toy-bird',x:279,y:301,w:67,h:51},
{id:'house',name:'Домик',stage:'decorate',symbol:'toy-house',x:224,y:350,w:56,h:67},
{id:'cosmonaut',name:'Космонавт',stage:'decorate',symbol:'toy-cosmonaut',x:217,y:464,w:46,h:76},
{id:'cone',name:'Шишка',stage:'decorate',symbol:'toy-cone',x:102,y:482,w:42,h:67},
{id:'bell',name:'Колокольчик',stage:'decorate',symbol:'toy-bell',x:329,y:484,w:53,h:63},
{id:'star',name:'Звезда',stage:'topper',symbol:'tree-star',x:202.5,y:12.1098,w:84,h:84}
];
class Game{
 constructor(){this.reset();}
 reset(){this.lit=false;this.placed=new Set();this.history=[];this.errors={};this.selected=null;this.hint=null;}
 get stage(){for(const stage of ['assembly','garland','decorate','topper'])if(items.some(i=>i.stage===stage&&!this.placed.has(i.id)))return stage;return this.lit?'complete':'ready';}
 ignite(){if(this.stage!=='ready')return false;this.lit=true;return true;}

 get available(){return items.filter(i=>i.stage===this.stage&&!this.placed.has(i.id));}
 select(id){if(!this.available.some(i=>i.id===id))return false;this.selected=id;this.hint=null;return true;}
 place(id,target){
  if(!this.available.some(i=>i.id===id))return{ok:false,reason:'unavailable'};
  if(id!==target){this.errors[id]=(this.errors[id]||0)+1;if(this.errors[id]>=2)this.hint=id;return{ok:false,reason:'wrong',hint:this.hint===id};}
  this.placed.add(id);this.history.push(id);this.selected=null;this.hint=null;return{ok:true,stage:this.stage};
 }
 showHint(){if(!this.available.length)return null;if(!this.selected)this.selected=this.available[0].id;this.hint=this.selected;return this.hint;}
 undo(){if(this.lit){this.lit=false;return true;}const id=this.history.pop();if(!id)return false;this.placed.delete(id);this.selected=null;this.hint=null;return true;}
 targetAt(x,y){
  if(!Number.isFinite(x)||!Number.isFinite(y))return null;
  const targets=this.available.filter(i=>x>=i.x-10&&x<=i.x+i.w+10&&y>=i.y-10&&y<=i.y+i.h+10);
  targets.sort((a,b)=>Math.hypot((x-a.x-a.w/2)/a.w,(y-a.y-a.h/2)/a.h)-Math.hypot((x-b.x-b.w/2)/b.w,(y-b.y-b.h/2)/b.h));return targets[0]?.id||null;
 }
}
return{Game,items};
});
