/* Phase D editor interaction helpers. The source image is never mutated. */
(()=>{'use strict';
function bindGestures({canvas,zoom,cropX,cropY,getOverflow,onStart,onChange}){
 const pointers=new Map(),controller=new AbortController(),options={signal:controller.signal};
 let single=null,pinch=null;
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const point=e=>({x:e.clientX,y:e.clientY});
 const setInput=(el,value)=>{const min=Number(el.min||0),max=Number(el.max||100);el.value=String(Math.max(min,Math.min(max,value)))};
 const beginSingle=id=>{const p=pointers.get(id);single={id,origin:p,x:Number(cropX.value),y:Number(cropY.value),overflow:getOverflow()};pinch=null};
 const down=e=>{
  if(e.pointerType==='mouse'&&e.button!==0)return;
  e.preventDefault();try{canvas.setPointerCapture?.(e.pointerId)}catch{}
  pointers.set(e.pointerId,point(e));onStart();
  if(pointers.size===1)beginSingle(e.pointerId);
  else if(pointers.size===2){const pts=[...pointers.values()];pinch={distance:Math.max(1,distance(pts[0],pts[1])),zoom:Number(zoom.value)};single=null}
 };
 const move=e=>{
  if(!pointers.has(e.pointerId))return;
  pointers.set(e.pointerId,point(e));
  if(pointers.size>=2&&pinch){const pts=[...pointers.values()].slice(0,2),factor=distance(pts[0],pts[1])/pinch.distance;setInput(zoom,pinch.zoom*factor);onChange()}
  else if(single&&single.id===e.pointerId){const p=point(e),dx=p.x-single.origin.x,dy=p.y-single.origin.y;setInput(cropX,single.x-(single.overflow.x>0?dx/single.overflow.x*100:0));setInput(cropY,single.y-(single.overflow.y>0?dy/single.overflow.y*100:0));onChange()}
 };
 const release=e=>{
  pointers.delete(e.pointerId);
  if(pointers.size===1){const [remaining]=pointers.keys();beginSingle(remaining)}
  else if(pointers.size===0){single=null;pinch=null}
  else if(pointers.size<2)pinch=null;
 };
 const keydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-'].includes(e.key))return;
  e.preventDefault();onStart();const step=e.shiftKey?5:1;
  if(e.key==='ArrowLeft')setInput(cropX,Number(cropX.value)-step);
  if(e.key==='ArrowRight')setInput(cropX,Number(cropX.value)+step);
  if(e.key==='ArrowUp')setInput(cropY,Number(cropY.value)-step);
  if(e.key==='ArrowDown')setInput(cropY,Number(cropY.value)+step);
  if(e.key==='+'||e.key==='=')setInput(zoom,Number(zoom.value)+5);
  if(e.key==='-')setInput(zoom,Number(zoom.value)-5);
  onChange();
 };
 canvas.addEventListener('pointerdown',down,options);
 canvas.addEventListener('pointermove',move,options);
 canvas.addEventListener('pointerup',release,options);
 canvas.addEventListener('pointercancel',release,options);
 canvas.addEventListener('lostpointercapture',release,options);
 canvas.addEventListener('keydown',keydown,options);
 return ()=>{for(const id of pointers.keys()){try{canvas.releasePointerCapture?.(id)}catch{}}pointers.clear();single=pinch=null;controller.abort()};
}
function grayscaleLikelihood(canvas){
 try{const w=Math.min(64,canvas.width),h=Math.min(64,canvas.height);if(!w||!h)return {likely:false};const sample=document.createElement('canvas');sample.width=w;sample.height=h;sample.getContext('2d').drawImage(canvas,0,0,w,h);const data=sample.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;let count=0,color=0;
 for(let i=0;i<data.length;i+=4){if(data[i+3]<20)continue;count++;if(Math.max(data[i],data[i+1],data[i+2])-Math.min(data[i],data[i+1],data[i+2])>18)color++}
 sample.width=sample.height=0;return {likely:count>0&&color/count<.04,confidence:count?1-color/count:0};
 }catch{return {likely:false,confidence:0}}
}
function releaseCanvas(canvas){if(!canvas)return;try{const ctx=canvas.getContext('2d');ctx?.clearRect(0,0,canvas.width,canvas.height);canvas.width=canvas.height=0}catch{}}
window.BDJRPhaseDEditor=Object.freeze({bindGestures,grayscaleLikelihood,releaseCanvas});
})();