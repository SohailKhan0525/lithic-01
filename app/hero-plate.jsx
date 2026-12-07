// Original vector plate for devices without WebGL. All geometry is drawn in code.
export default function HeroPlate(){return <svg viewBox="0 0 620 440" fill="none">
 <defs>
  <linearGradient id="hero-barrel" x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#626e71"/><stop offset=".22" stopColor="#333e42"/><stop offset=".55" stopColor="#11191b"/><stop offset=".83" stopColor="#263236"/><stop offset="1" stopColor="#080e10"/></linearGradient>
  <radialGradient id="hero-glass" cx=".35" cy=".28" r=".77"><stop stopColor="#b7834c"/><stop offset=".25" stopColor="#55423a"/><stop offset=".58" stopColor="#201f28"/><stop offset=".79" stopColor="#2c3940"/><stop offset="1" stopColor="#080f13"/></radialGradient>
  <linearGradient id="hero-reflection" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff0bb" stopOpacity=".8"/><stop offset="1" stopColor="#ac6e4d" stopOpacity="0"/></linearGradient>
 </defs>
 <g transform="rotate(-14 310 220)">
  <path d="M152 92H386C460 92 491 151 491 220S460 348 386 348H152C103 348 79 290 79 220S103 92 152 92Z" fill="url(#hero-barrel)" stroke="#809093" strokeWidth="2"/>
  {[142,156,278,287,318,330].map((x,i)=><path key={x} d={'M'+x+' 96C'+(x-68)+' 132 '+(x-68)+' 306 '+x+' 344'} stroke={i%2?'#10191b':'#56666a'} strokeWidth={i<2?3:2}/>)}
  {Array.from({length:19},(_,i)=>{const y=111+i*12,x=111+Math.pow((y-219)/112,2)*50;return <path key={i} d={'M'+x+' '+y+'h110'} stroke={i%2?'#829094':'#070e10'} strokeWidth={i%2?2:4} opacity=".75"/>})}
  <path d="M277 121h31" stroke="#e3895d" strokeWidth="4" strokeLinecap="round"/>
  <ellipse cx="408" cy="220" rx="96" ry="130" fill="#121c20" stroke="#8a989a" strokeWidth="3"/>
  {[88,82,74,69].map((r,i)=><ellipse key={r} cx="408" cy="220" rx={r} ry={r*1.35} stroke={i%2?'#2b393e':'#647579'} strokeWidth={i===1?4:2}/>)}
  <ellipse cx="408" cy="220" rx="65" ry="91" fill="url(#hero-glass)" stroke="#45575e" strokeWidth="2"/>
  <path d="M374 163C386 137 423 131 440 163C420 159 390 171 370 191Z" fill="url(#hero-reflection)"/>
  <ellipse cx="425" cy="243" rx="18" ry="29" stroke="#987756" opacity=".48"/>
 </g>
 </svg>}
