/* Shared image engine for BD Job Photo Resizer. All KB limits use decimal bytes (1 KB = 1000 bytes). */
(()=>{'use strict';
const MIME=new Set(['image/jpeg','image/png','image/webp']);
const MAX_INPUT_BYTES=15_000_000,MAX_DIMENSION=5000;
const bytesForKB=kb=>Number(kb)*1000;
const classifyError=(error,file)=>{
 const name=error?.name||'',message=String(error?.message||'');
 if(file?.size>MAX_INPUT_BYTES)return {code:'oversized',message:'File exceeds the 15 MB input limit. Choose a smaller image.'};
 if(name==='OutOfMemoryError'||name==='QuotaExceededError'||/out of memory|memory pressure|allocation failed|insufficient memory|insufficient resources|oom/i.test(message))return {code:'oom',message:'Your device ran out of memory while processing. Try a smaller source image or lower output dimensions.'};
 if(name==='InvalidStateError'||/decode|corrupt|invalid image/i.test(message))return {code:'decode-failure',message:'The image could not be decoded. It may be corrupt; try opening and re-saving it.'};
 return {code:'processing-failure',message:message||'Image processing failed. Try another image or smaller dimensions.'};
};
function inspectFile(file){
 if(!file)return {valid:false,code:'missing',message:'Choose an image file to begin.'};
 const mime=(file.type||'').toLowerCase();
 if(/image\/(heic|heif)/.test(mime)||/\.(heic|heif)$/i.test(file.name||''))return {valid:false,code:'unsupported-heic',message:'HEIC/HEIF is not supported in this tool yet. Convert it to JPG, PNG or WebP on your device, then upload the converted file.'};
 if(mime==='image/gif')return {valid:false,code:'animated-image',message:'GIF image detected (animation/multiple frames may be present). Animated images are not supported; choose a still JPG, PNG or WebP frame.'};
 if(!MIME.has(mime))return {valid:false,code:'unsupported-mime',message:'Unsupported image format. Please choose a JPG/JPEG, PNG or WebP file.'};
 if(file.size>MAX_INPUT_BYTES)return {valid:false,code:'oversized',message:'File exceeds the 15 MB input limit. Choose a smaller image.'};
 return {valid:true,mime,animated:null};
}
async function detectAnimation(file){
 const mime=(file.type||'').toLowerCase();
 if(mime==='image/gif')return {animated:true,format:'GIF',frames:'multiple-or-unknown'};
 if(mime==='image/png'){
  const buffer=await file.slice(0,Math.min(file.size,2_000_000)).arrayBuffer(),u=new Uint8Array(buffer);
  for(let i=8;i+4<u.length;i++){if(u[i]===97&&u[i+1]===99&&u[i+2]===84&&u[i+3]===76)return {animated:true,format:'APNG',frames:'multiple-or-unknown'}}
 }
 if(mime==='image/webp'){
  const buffer=await file.slice(0,Math.min(file.size,2_000_000)).arrayBuffer(),u=new Uint8Array(buffer);
  for(let i=12;i+4<u.length;i++){if(u[i]===65&&u[i+1]===78&&u[i+2]===73&&u[i+3]===77)return {animated:true,format:'Animated WebP',frames:'multiple-or-unknown'}}
 }
 return {animated:false,format:mime.split('/')[1]?.toUpperCase()||'unknown',frames:1};
}
async function load(file){
 const inspection=inspectFile(file);
 if(!inspection.valid){const e=new Error(inspection.message);e.code=inspection.code;throw e}
 const animation=await detectAnimation(file);
 if(animation.animated){const e=new Error(animation.format+' contains animation/multiple frames. Animated output is not supported; use a still-image version.');e.code='animated-image';throw e}
 let bitmap=null,objectUrl=null,source=null;
 try{
  if(typeof createImageBitmap==='function'){
   try{bitmap=await createImageBitmap(file,{imageOrientation:'from-image'});source={image:bitmap,width:bitmap.width,height:bitmap.height,close:()=>bitmap?.close()};}
   catch(error){const mapped=classifyError(error,file);if(mapped.code==='oom'){const memoryError=new Error(mapped.message,{cause:error});memoryError.name='OutOfMemoryError';memoryError.code='oom';throw memoryError}bitmap=null}
  }
  if(!source){
   objectUrl=URL.createObjectURL(file);
   const img=new Image();
   await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('Image decode failed. The file may be corrupt or unsupported.'));img.src=objectUrl});
   source={image:img,width:img.naturalWidth,height:img.naturalHeight,close:()=>{}};
  }
  if(!source.width||!source.height)throw new Error('Image decode failed: zero pixel dimensions.');
  return {source,animation,inspection,cleanup(){try{source.close()}catch{}if(objectUrl)URL.revokeObjectURL(objectUrl)}};
 }catch(error){try{bitmap?.close()}catch{}if(objectUrl)URL.revokeObjectURL(objectUrl);const mapped=classifyError(error,file);error.code=error.code||mapped.code;if(mapped.code==='oom'||mapped.code==='decode-failure')error.message=mapped.message;else error.message=error.message||mapped.message;throw error}
}
async function blobOf(canvas,type,quality){
 return new Promise((resolve,reject)=>{try{canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Canvas encoding returned no file.')) ,type,quality)}catch(error){reject(error)}});
}
async function verifyBlob(blob,type,width,height){
 if(blob.type!==type)throw new Error('Browser did not encode the requested '+type+' format.');
 let decoded;
 try{if(typeof createImageBitmap==='function'){decoded=await createImageBitmap(blob);if(decoded.width!==width||decoded.height!==height)throw new Error('Encoded output dimensions do not match requested dimensions.');}
 else{const url=URL.createObjectURL(blob);try{const img=new Image();await new Promise((res,rej)=>{img.onload=res;img.onerror=()=>rej(new Error('Encoded output failed to decode.'));img.src=url});if(img.naturalWidth!==width||img.naturalHeight!==height)throw new Error('Encoded output dimensions do not match requested dimensions.')}finally{URL.revokeObjectURL(url)}}
 }finally{try{decoded?.close()}catch{}}
 if(!Number.isFinite(blob.size)||blob.size<=0)throw new Error('Encoded output has an invalid byte size.');
 return {bytes:blob.size,width,height,type:blob.type};
}
async function encodeStrict(canvas,{type='image/jpeg',quality=.85,maxKB=0,minKB=0}={}){
 if(!MIME.has(type))throw new Error('Unsupported output format.');
 const width=canvas.width,height=canvas.height;
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||width>MAX_DIMENSION||height>MAX_DIMENSION)throw new Error('Output dimensions must be whole numbers from 1 to 5000 px.');
 maxKB=Number(maxKB)||0;minKB=Number(minKB)||0;
 if(maxKB<0||minKB<0||!Number.isFinite(maxKB)||!Number.isFinite(minKB))throw new Error('KB limits must be valid non-negative numbers.');
 if(maxKB>0&&minKB>maxKB)throw new Error('Minimum KB cannot be greater than Maximum KB. Adjust limits or use Reset.');
 const maxBytes=maxKB?bytesForKB(maxKB):Infinity,minBytes=minKB?bytesForKB(minKB):0;
 let blob=await blobOf(canvas,type,Math.min(1,Math.max(.01,Number(quality)||.85))),selectedQuality=Math.min(1,Math.max(.01,Number(quality)||.85));
 if(type==='image/jpeg'&&maxBytes!==Infinity&&blob.size>maxBytes){
  let low=.01,high=selectedQuality,best=null,bestQ=0;
  for(let i=0;i<24;i++){const q=(low+high)/2,candidate=await blobOf(canvas,type,q);if(candidate.size<=maxBytes){best=candidate;bestQ=q;low=q}else high=q}
  if(best){blob=best;selectedQuality=bestQ}
  else {blob=await blobOf(canvas,type,.01);selectedQuality=.01}
 }
 if(type==='image/jpeg'&&minBytes>0&&blob.size<minBytes){
  const fullQuality=await blobOf(canvas,type,1);
  if(fullQuality.size<minBytes){blob=fullQuality;selectedQuality=1}
  else{
   let low=selectedQuality,high=1,best=null,bestQ=1;
   for(let i=0;i<24;i++){const q=(low+high)/2,candidate=await blobOf(canvas,type,q);if(candidate.size>=minBytes){best=candidate;bestQ=q;high=q}else low=q}
   if(best){blob=best;selectedQuality=bestQ}
  }
 }
 const facts=await verifyBlob(blob,type,width,height);
 if(facts.bytes>maxBytes)throw new Error((type==='image/png'?'PNG is lossless and this naturally encoded output exceeds the maximum ': 'Maximum ')+maxKB+' KB limit cannot be met with this image and format. Try Reset, lower dimensions, or Custom limit / another format. Download blocked.');
 if(facts.bytes<minBytes)throw new Error('Minimum '+minKB+' KB limit cannot be met naturally by this encoding (actual '+(facts.bytes/1000).toFixed(2)+' KB). No padding or fake metadata was added. Adjust the limit or use Reset / Custom limit. Download blocked.');
 return {blob,bytes:facts.bytes,width:facts.width,height:facts.height,type:facts.type,quality:selectedQuality,verified:true};
}
window.BDJRImageEngine=Object.freeze({inspectFile,detectAnimation,load,encodeStrict,bytesForKB,classifyError,MAX_INPUT_BYTES,MAX_DIMENSION});
})();