const rays=[115,155,195,235,275,315,355].map(y=>{
 const d=y-235, mid=235+d*.36;
 return 'M64 '+y+'H272 C321 '+y+' 374 '+(235+d*.58)+' 410 '+(235+d*.54)+' S514 '+mid+' 563 '+(235+d*.22)+' Q663 '+(235+d*.13)+' 755 235';
});
export default function LightPlate(){return <svg className="ray-plate" viewBox="0 0 830 470" aria-hidden="true" fill="none">
 <defs>
  <pattern id="bench-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="#a8d5dc" opacity=".15"/></pattern>
  <linearGradient id="bench-glass" x2="1"><stop stopColor="#72cdf0" stopOpacity=".08"/><stop offset=".55" stopColor="#a5f9ef" stopOpacity=".45"/><stop offset="1" stopColor="#74edf0" stopOpacity=".14"/></linearGradient>
  <linearGradient id="bench-ray" x1="64" x2="755" y1="235" y2="235" gradientUnits="userSpaceOnUse"><stop stopColor="#a2cfff"/><stop offset=".56" stopColor="#94ffe0"/><stop offset="1" stopColor="#f4fae0"/></linearGradient>
  <radialGradient id="bench-halo"><stop stopColor="#e7ffe6" stopOpacity=".82"/><stop offset=".22" stopColor="#a3ffd6" stopOpacity=".34"/><stop offset="1" stopColor="#85ffd4" stopOpacity="0"/></radialGradient>
 </defs>
 <rect x="24" y="34" width="782" height="402" rx="16" fill="url(#bench-grid)" opacity=".7"/>
 <path d="M38 235H792M64 81V389M755 81V389" stroke="#a3cbd2" opacity=".44" strokeDasharray="3 7"/>
 <path d="M50 73H77M50 397H77M742 73H769M742 397H769" stroke="#95d0dc" opacity=".62"/>
 <g stroke="#a5e8ee" strokeWidth="1.3">
  <path d="M272 74C213 138 213 332 272 396C329 331 329 139 272 74Z M563 120C525 169 525 301 563 350C603 301 603 169 563 120Z" fill="url(#bench-glass)"/>
  <path d="M272 74V396M563 120V350" opacity=".42" strokeDasharray="3 7"/>
 </g>
 <g stroke="url(#bench-ray)" strokeWidth="1.5">{rays.map((d,i)=><path key={i} className="ray-line" pathLength="1" d={d} opacity={i===3?.92:.68}/>)}</g>
 <g stroke="#ddfff0" strokeWidth="2.8" strokeLinecap="round">{rays.map((d,i)=><path key={i} className="ray-packet" style={{'--delay':i*.14+'s'}} pathLength="1" d={d}/>)}</g>
 <g stroke="#83babf" fill="#17363f"><path className="aperture-upper" d="M399 87H421L417 190H403Z"/><path className="aperture-lower" d="M403 280H417L421 383H399Z"/></g>
 <g className="focus-target"><circle cx="755" cy="235" r="52" fill="url(#bench-halo)"/><circle cx="755" cy="235" r="13" stroke="#c6fdeb" opacity=".63"/><circle cx="755" cy="235" r="4.5" fill="#ecfff5"/></g>
 </svg>}
