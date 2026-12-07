import Experience from './experience';
import poster from './ascii-poster';
import {lightPlate,anatomyPlate,irisPlate,materialPlate} from './ascii-grid';
import {banner} from './ascii-type';
import {ChapterSignal,PageSignal} from './ascii-caption';

function Heading({word, primary=false}){
 const H=primary?'h1':'h2';
 return <H className={'ascii-title'+(primary?' is-main':'')} aria-label={word}><span aria-hidden="true" data-type-plate>{banner(word)}</span></H>;
}
function Prompt({children}){return <p className="prompt"><span aria-hidden="true">{'|>'}</span><span>{children}</span></p>}
function Frame({title,columns,className='',children}){
 return <figure className={'ascii-frame '+className} style={{'--cols':columns}}>
   <div className="frame-rule" aria-hidden="true">{'+--------------------------------------------------------------------------------------------------------------------------------+'}</div>
   <div className="art-surface">{children}</div>
   <figcaption>{'| '+title+' |'}</figcaption>
 </figure>;
}
const materials=[
 ['aluminium','01 / ANODIZED ALUMINIUM','A low-glare barrel with a positive grip.'],
 ['glass','02 / COATED OPTICAL GLASS','The warm reflection describes the surface, not the color of the image.'],
 ['index','03 / VERMILION INDEX','A single reference mark you can pick out at a glance.'],
];
export default function Page(){return <>
 <header className="console-header">
   <span>{'[:+] LITHIC / 01'}</span><span>OPTICAL STUDY.TXT</span><span>{'[ READ ONLY ]'}</span>
   <PageSignal/>
 </header>
 <main className="console-shell">
  <section className="hero console-section" aria-label="LITHIC 01">
   <ChapterSignal number="00" tag="INITIALIZE"/>
   <div className="console-split hero-grid">
    <div className="terminal-copy">
     <p className="terminal-kicker">:: INDEPENDENT OPTICAL STUDY</p>
     <Heading word="LITHIC" primary/>
     <Prompt>Light, held.</Prompt>
     <Prompt>A fictional 50 mm manual lens, drawn one character at a time. Find the glass, the aperture and the parts that move.</Prompt>
     <p className="passive-scroll">{'v   SCROLL TO READ   v'}</p>
    </div>
    <Frame columns={80} title="PLATE 01 / LENS PORTRAIT / GEMINI SOURCE" className="hero-frame">
      <pre className="ascii-art" id="ascii-hero" role="img" aria-label="ASCII portrait of the LITHIC lens">{poster}</pre>
    </Frame>
   </div>
  </section>
  <section className="console-section console-split section-duo" id="intent">
   <ChapterSignal number="01" tag="OPTICAL PATH"/>
   <div className="terminal-copy"><Heading word="INTENT"/><Prompt>A lens gathers light before the camera records it. In this simplified diagram, incoming rays meet at one point.</Prompt></div>
   <Frame columns={50} title="INCIDENT LIGHT > FOCUS PLANE"><pre className="ascii-art" id="ascii-light" aria-hidden="true">{lightPlate()}</pre></Frame>
  </section>
  <section className="console-section film" id="film">
   <ChapterSignal number="02" tag="FRAME BUFFER"/>
   <div className="film-sticky">
    <div className="terminal-copy film-title"><Heading word="REEL"/><Prompt>Scroll down to turn the lens. Scroll back up to reverse the shot.</Prompt><p className="terminal-kicker">:: GEMINI / 10 SEC</p></div>
    <Frame columns={80} title="ORIGINAL GEMINI CLIP / PRINTABLE ASCII" className="film-frame">
     <pre className="ascii-art" id="ascii-film" aria-hidden="true">{poster}</pre>
     <video id="film-video" muted playsInline preload="metadata" src="/lithic-gemini-v2.mp4" aria-hidden="true"/>
    </Frame>
    <div className="film-bar"><span>FRAME <b id="film-tick">001</b> / 240</span><div aria-hidden="true" className="film-meter"><span>------------------------------------------------------------</span><b id="film-meter">============================================================</b></div><span>{'<< SCRUB >>'}</span></div>
   </div>
  </section>
  <section className="console-section console-split section-duo" id="anatomy">
   <ChapterSignal number="03" tag="MECHANICAL ASSEMBLY"/>
   <div className="terminal-copy"><Heading word="PARTS"/><Prompt>Scroll to separate the four parts along one optical axis.</Prompt><ol className="number-list"><li>Focus ring</li><li>Front element</li><li>Iris assembly</li><li>Rear group</li></ol></div>
   <Frame columns={68} title="EXPLODED VIEW / FRONT > REAR"><pre className="ascii-art" id="ascii-cut" aria-hidden="true">{anatomyPlate()}</pre></Frame>
  </section>
  <section className="console-section console-split section-duo" id="aperture">
   <ChapterSignal number="04" tag="DIAPHRAGM"/>
   <div className="terminal-copy"><Heading word="IRIS"/><Prompt>Closing the iris narrows the opening and lets less light through. A smaller aperture can keep more of a scene in focus.</Prompt></div>
   <Frame columns={53} title="NINE BLADE STUDY / OPEN > CLOSED"><pre className="ascii-art" id="ascii-iris" aria-hidden="true">{irisPlate()}</pre></Frame>
  </section>
  <section className="console-section" id="materials">
   <ChapterSignal number="05" tag="SURFACE SAMPLES"/>
   <div className="terminal-copy wide-copy"><Heading word="FINISH"/><Prompt>Three surfaces. Three different jobs.</Prompt></div>
   <div className="texture-row">{materials.map(([type,label,description])=><article key={type} className={'texture texture-'+type}><Frame columns={42} title={label}><pre className="ascii-art" aria-hidden="true">{materialPlate(type)}</pre></Frame><Prompt>{description}</Prompt></article>)}</div>
  </section>
  <section className="console-section console-split section-duo" id="notes">
   <ChapterSignal number="06" tag="REFERENCE PLATE"/>
   <div className="terminal-copy"><Heading word="NOTES"/><Prompt>Concept targets only. These are not measured or production specifications.</Prompt></div>
   <dl className="spec-grid">{[['FOCAL LENGTH','50 MM'],['FOCUS','MANUAL ROTATION'],['APERTURE','NINE BLADES'],['FINISH','MATTE OBSIDIAN'],['STATUS','DESIGN CONCEPT']].map(([key,value])=><div key={key} className="note-row"><dt>{'| '+key}</dt><dd>{value+' |'}</dd></div>)}</dl>
  </section>
  <section className="console-section console-split section-duo" id="sheet">
   <ChapterSignal number="07" tag="END OF FILE"/>
   <div className="terminal-copy"><Heading word="EOF"/><Prompt>A fictional lens. A real design study.</Prompt><p className="terminal-kicker">:: TRANSMISSION COMPLETE</p></div>
   <Frame columns={53} title="LITHIC 01 / END PLATE"><pre className="ascii-art" id="ascii-end" aria-hidden="true">{irisPlate(.81)}</pre></Frame>
  </section>
 </main>
 <footer className="console-footer"><span>{'[ LITHIC / 01 ]'}</span><span>END OF OPTICAL STUDY.TXT</span></footer>
 <Experience/>
 </>}
