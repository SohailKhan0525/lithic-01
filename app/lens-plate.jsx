// Original isometric-style fallback. Rounded solids are painted rear to front.
// A thin dot row marks the grip texture; no character glyphs or external artwork.
const sections=[
 {x:470,rx:36,ry:66,depth:38,dots:false},
 {x:370,rx:34,ry:63,depth:24,dots:false},
 {x:274,rx:41,ry:80,depth:48,dots:false},
 {x:164,rx:48,ry:94,depth:66,dots:true}
];
function Optic({x,rx,ry,depth,dots}){
 const y=156,d=depth;
 const face=[x,y],back=[x+d,y];
 const shell='M'+x+' '+(y-ry)+'H'+back[0]+'a'+rx+' '+ry+' 0 0 1 0 '+(2*ry)+'H'+x+'a'+rx+' '+ry+' 0 0 1 0 '+(-2*ry)+'Z';
 return <g data-optic>
   <path d={shell} fill="#3e2b24" stroke="#b18b73" strokeWidth="1.15"/>
   <path d={'M'+x+' '+(y-ry+7)+'H'+back[0]+'M'+x+' '+(y+ry-9)+'H'+back[0]} fill="none" stroke="#785d4d" strokeWidth="1"/>
   {dots&&Array.from({length:7},(_,i)=><g key={i}>{[0,1,2].map((j)=><circle key={j} cx={x+12+7*i} cy={y-ry+15+j*6} r="1.3" fill={j===0?'#d9af90':'#856b58'}/>)}</g>)}
   <ellipse cx={face[0]} cy={face[1]} rx={rx} ry={ry} fill="#2d211c" stroke="#e3b899" strokeWidth="1.25"/>
   <ellipse cx={face[0]} cy={face[1]} rx={rx*.82} ry={ry*.84} fill="none" stroke="#866956"/>
   <ellipse cx={face[0]} cy={face[1]} rx={rx*.65} ry={ry*.68} fill="#39281f" stroke="#b78a6b" strokeWidth="1"/>
   <ellipse cx={face[0]-4} cy={face[1]-6} rx={rx*.34} ry={ry*.39} fill="#221915" stroke="#6c4e3d" strokeWidth=".95"/>
 </g>;
}
export default function LensPlate(){return <svg viewBox="0 0 640 315" fill="none" aria-hidden="true"><g transform="rotate(-10 320 156)">{sections.map(t=><Optic key={t.x} {...t}/>)}</g></svg>;}
