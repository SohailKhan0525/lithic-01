export const COLS=80,ROWS=24;
const RAMP=' .\x60:-=+*#%@';
const im=(x,a,b)=>Math.min(b,Math.max(a,x));
export function frameToText(samples,stride=4){
 const luminance=new Float32Array(COLS*ROWS);
 for(let i=0;i<luminance.length;i++){
  const p=i*stride;
  luminance[i]=.2126*samples[p]+.7152*samples[p+1]+.0722*samples[p+2];
 }
 let art='';
 for(let y=0;y<ROWS;y++){
  for(let x=0;x<COLS;x++){
   const i=y*COLS+x;
   const left=luminance[x?i-1:i],right=luminance[x+1<COLS?i+1:i];
   const up=luminance[y?i-COLS:i],down=luminance[y+1<ROWS?i+COLS:i];
   const edge=Math.abs(left-right)+Math.abs(up-down);
   const v=luminance[i], detail=Math.min(38, edge*1.17);
   const tone=Math.pow(im(((v-22)*1.06+detail)/145,0,1),.82);
   const dither=([0,2,3,1][(x%2)+2*(y%2)]-1.5)*.14;
   art+=RAMP[im(Math.floor(tone*(RAMP.length-1)+dither+.40),0,RAMP.length-1)];
  }
  if(y<ROWS-1)art+=String.fromCharCode(10);
 }
 return art;
}

function sheet(cols,rows){
 const grid=Array.from({length:rows},()=>Array(cols).fill(' '));
 function set(x,y,c){const a=Math.round(x),b=Math.round(y);if(a>=0&&a<cols&&b>=0&&b<rows)grid[b][a]=c;}
 function line(x0,y0,x1,y1,c,skip=1){
  const count=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*1.25));
  for(let i=0;i<=count;i+=skip)set(x0+(x1-x0)*i/count,y0+(y1-y0)*i/count,c);
 }
 function ellipse(x,y,rx,ry,c){
   for(let i=0;i<160;i++){const t=i*Math.PI/80;set(x+Math.cos(t)*rx,y+Math.sin(t)*ry,c);}
 }
 return {grid,set,line,ellipse,text:()=>grid.map(r=>r.join('').trimEnd()).join('\n')};
}

export function lightPlate(p=1){
 const {line,ellipse,set,text}=sheet(50,16);
 line(2,7.5,47,7.5,'-',3);line(39,1,39,13,':',2);
 ellipse(20,7.5,3,5.3,'+');
 const trace=(a,b,c,d,ch)=>{const t=im(p,0,1);line(a,b,a+(c-a)*t,b+(d-b)*t,ch,2);};
 for(const y of [3,5,10,12]){
  trace(1,y,19,y,'-');
  if(p>.26)line(20,y,20+19*im((p-.26)/.74,0,1),y+(7.5-y)*im((p-.26)/.74,0,1),y<7?'\\':'/',2);
 }
 if(p>.92)set(39,7.5,'@');
 return text();
}

export function anatomyPlate(p=.78){
 const {set,line,ellipse,text}=sheet(68,24);
 line(1,11.5,66,11.5,'-',3);set(2,11.5,'+');set(65,11.5,'+');
 const groups=[[-3,9,6],[-1,7,4],[1,5.4,2],[3,7.7,3]];
 groups.forEach(([d,rad,length],j)=>{
  const x=33+d*(2.6+p*5.3),y=11.5+(1.5-j)*.5,a=rad*.66;
  line(x-a-length,y-7.3+Math.abs(d)*.22,x+a+length,y-7.3+Math.abs(d)*.22,'.',4);
  for(let k=0;k<=length;k++)ellipse(x+k-length/2,y,a,rad,k===length?'#':(k%2===0?':':'.'));
  ellipse(x+length/2,y,a*.56,rad*.63,j===1||j===3?'*':'+');
  if(j===2)ellipse(x+length/2,y,1.3,2.4,'@');
  set(x,y+10,j+1);
 });
 return text();
}

export function irisPlate(p=.45){
 const {set,text}=sheet(53,23),inner=.52-.37*p;
 for(let j=0;j<23;j++)for(let i=0;i<53;i++){
   const x=(i-26)/24.7,y=(j-11)/10.3,r=Math.hypot(x,y),theta=Math.atan2(y,x);
   if(r>1.01)continue;
   const phase=((theta/(Math.PI*2)*9+9+.62*r+p*.7)%1+1)%1;
   const rim=inner+.047*Math.cos(theta*9+p*2);
   const c=r>.955?'@':r>.855?(i%2===0?'+':':'):r<rim?(r>rim-.064?'#':'.'):phase<.15?'*':phase<.42?'+':phase<.72?'-':':';
   set(i,j,c);
 }
 return text();
}

export function materialPlate(type){
 const {set,text}=sheet(42,17);
 for(let y=0;y<17;y++)for(let x=0;x<42;x++){
  let s='.';const dx=(x-20.5)/21,dy=(y-8)/8;
  if(type==='aluminium')s=' .:-/|#'[Math.round((Math.sin(x*1.8+y*.4)*.28+Math.cos((x-y*1.4)*.18)*.22+.53)*6)];
  if(type==='glass'){const r=Math.hypot(dx+.11,dy*.58);s=' .-=+*@'[Math.round(im(.15+.66*Math.exp(-Math.pow(r-.42,2)*65)+.18*Math.sin(r*52),0,1)*6)];}
  if(type==='index')s=Math.abs(x-32+y*1.85)<1.7?'@':(x+y*2)%7<2?'/':'.';
  set(x,y,s);
 }
 return text();
}
