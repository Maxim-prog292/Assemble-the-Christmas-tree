/* Local Blender renders from RMI_Velvet_Interactive_Complete v02.
   A03/A05 keep their full common 500×650 projection; symbol viewBoxes isolate tray pieces. */
(()=>{'use strict';const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.classList.add('paper-symbols');svg.setAttribute('aria-hidden','true');
const defs=document.createElementNS(ns,'defs');svg.append(defs);document.body.prepend(svg);
const assets={"assembly":{"trunk":{"file":"assets/velvet/models/A03_trunk.webp","box":[196.1905,490.3564,95.873,86.3281]},"lower":{"file":"assets/velvet/models/A03_lower.webp","box":[37.4603,291.6748,424.4444,262.793]},"middle":{"file":"assets/velvet/models/A03_middle.webp","box":[83.4921,180.5908,329.8413,236.7676]},"upper":{"file":"assets/velvet/models/A03_upper.webp","box":[131.746,133.3008,230.7937,152.9785]},"tip":{"file":"assets/velvet/models/A03_tip.webp","box":[190.4762,77.124,109.8413,72.3633]}},"toys":{"toy-red-ball":{"file":"assets/velvet/models/R08_floral.webp","size":[384,512],"box":[12,54,372,496]},"toy-blue-ball":{"file":"assets/velvet/models/R08_striped.webp","size":[427,512],"box":[49,40,378,440]},"toy-icicle":{"file":"assets/velvet/models/N06_idle.webp","size":[215,512],"box":[58,37,157,466]},"toy-bird":{"file":"assets/velvet/models/N07_idle.webp","size":[512,384],"box":[101,27,413,323]},"toy-house":{"file":"assets/velvet/models/N08_idle.webp","size":[427,512],"box":[64,37,363,465]},"toy-cosmonaut":{"file":"assets/velvet/models/N09_idle.webp","size":[310,512],"box":[28,37,282,470]},"toy-cone":{"file":"assets/velvet/models/N10_idle.webp","size":[321,512],"box":[65,38,256,464]},"toy-bell":{"file":"assets/velvet/models/N11_idle.webp","size":[434,512],"box":[56,38,377,469]}},"star":{"file":"assets/velvet/models/A04_topper.webp","box":[202.5,12.1098,84,84],"socket_attachment":[35.0,62.42229767143726],"tree_tip":[244.5,78.71659398078918],"source_world_tip":[250.0,78.71659398078918],"insertion_depth":8.3},"garlands":[{"id":"garland-1","box":[181.381,134.9961,137.5556,68.9727],"anchors":[[216.01498126983643,174.2403358221054],[250.0,177.0928680896759],[283.9850187301636,174.2403358221054]]},{"id":"garland-2","box":[140.4286,213.0723,218.5079,75.0029],"anchors":[[182.93321132659912,254.8863708972931],[227.6443988084793,261.1076086759567],[272.3555862903595,261.1076086759567],[317.0667886734009,254.8863708972931]]},{"id":"garland-3","box":[98.2063,300.6699,302.9524,82.6201],"anchors":[[145.70903778076172,344.912226498127],[197.85451889038086,353.59974801540375],[250.0,356.03714883327484],[302.14548110961914,353.59974801540375],[354.2909622192383,344.912226498127]]},{"id":"garland-4","box":[58.8413,404.7715,382.3175,88.6504],"anchors":[[108.54022949934006,450.3517597913742],[165.12413322925568,461.0865980386734],[221.7080444097519,466.3975104689598],[278.2919704914093,466.3975104689598],[334.87585186958313,461.0865980386734],[391.45976305007935,450.3517597913742]]}]};
function node(tag,attrs,parent){const n=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs||{}))n.setAttribute(k,v);if(parent)parent.append(n);return n;}
function picture(parent,file,width,height,attrs={}){return node('image',{href:file,x:0,y:0,width,height,preserveAspectRatio:'none',...attrs},parent);}
function symbol(id,box){const s=node('symbol',{id,viewBox:box.join(' '),'data-velvet':'true',overflow:'hidden'},defs);s.id=id;return s;}
function use(parent,id,x,y,w,h){return node('use',{href:'#'+id,x,y,width:w,height:h},parent);}
for(const[id,part]of Object.entries(assets.assembly)){const s=symbol('tree-'+id,part.box);picture(s,part.file,500,650);}
for(const[id,part]of Object.entries(assets.toys)){const[x,y,x2,y2]=part.box,s=symbol(id,[x,y,x2-x,y2-y]);picture(s,part.file,...part.size);}
const star=symbol('tree-star',[0,0,70,70]);picture(star,assets.star.file,70,70);
for(const [index,loop]of assets.garlands.entries()){
 const s=symbol(loop.id,loop.box),clip=node('clipPath',{id:'velvet-'+loop.id+'-clip',clipPathUnits:'userSpaceOnUse'},defs);
 node('rect',{x:loop.box[0],y:loop.box[1],width:loop.box[2],height:loop.box[3]},clip);
 picture(s,'assets/velvet/models/A05_wire.webp',500,650,{class:'velvet-garland-wire'});
 picture(s,'assets/velvet/models/A05_bulbs.webp',500,650,{class:'velvet-garland-bulbs'});
 const light=picture(s,'assets/velvet/models/A05_light.webp',500,650,{class:'velvet-garland-light'});light.style.setProperty('--light-delay',(index*.38)+'s');
}
function makeTree(parent,{placed=null,reference=false}={}){
 parent.replaceChildren();parent.setAttribute('viewBox','0 0 500 650');
 for(const item of TreeGame.items)if(item.stage==='assembly'&&(reference||placed?.has(item.id)))use(parent,item.symbol,item.x,item.y,item.w,item.h);
 // One fitted image avoids the nested symbol's letterboxing. Snow covers the
 // foot of the trunk, while hanging ornaments remain in front of the drift.
 picture(parent,'assets/velvet/media/snowbank.webp',520,120,{x:-10,y:520,class:'tree-snowbank','data-velvet':'true'});
 for(const item of TreeGame.items)if(reference||placed?.has(item.id)){
  if(item.stage==='assembly')continue;
  if(item.stage==='garland'){
   // Direct SVG descendants keep blinking styles out of SVG-use shadow trees.
   const group=node('g',{'data-garland':item.id,'data-velvet':'true',class:'velvet-garland-group','clip-path':'url(#velvet-'+item.id+'-clip)'},parent);
   const source=defs.querySelector('#'+item.symbol);for(const child of source.children)group.append(child.cloneNode(true));
  }else use(parent,item.symbol,item.x,item.y,item.w,item.h);
 }
}
window.TreeArt={makeTree,use};})();
