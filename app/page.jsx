import Experience from './experience';
import poster from './ascii-poster';
import {lightPlate,anatomyPlate,irisPlate,materialPlate} from './ascii-grid';
import {SiteHeader,SiteFooter,SectionIndex,MotionLink,HeroIndicator} from './motion-ui';
export default function Page(){return <>
  <a href="#main" className="skip">Skip to content</a>
  <span id="top" aria-hidden="true"/>
  <SiteHeader/>
  <main id="main">
    <section className="hero" data-motion="hero" aria-labelledby="hero-heading">
      <div className="hero-grid" aria-hidden="true"/>
      <div className="hero-copy">
       <div className="hero-kicker"><HeroIndicator/> LITHIC / INDEPENDENT DESIGN</div>
       <h1 id="hero-heading">Light,<br/><em>held.</em></h1>
       <p className="hero-deck">A 50 mm manual lens, imagined from the aperture out. Explore the shape of light, one frame at a time.</p>
       <div className="hero-bottom"><MotionLink href="#film" className="cta">Enter the study</MotionLink><a className="quiet-link" href="#anatomy">See the cutaway <svg aria-hidden="true" width="10" height="10" viewBox="0 0 12 12"><path d="M2 10 10 2m-6 0h6v6" fill="none" stroke="currentColor" strokeWidth="1.3"/></svg></a></div>
      </div>
      <figure className="hero-art">
       <div className="hero-window">
        <div className="hero-still ascii-surface"><pre className="ascii-raster" role="img" aria-label="ASCII portrait of the LITHIC camera lens, based on the Gemini film">{poster}</pre></div>
        <pre className="hero-reticle" aria-hidden="true">{"+---+\n: + :\n+---+"}</pre>
        <span className="hero-plate-id" aria-hidden="true">01 / 50<span>MM</span></span>
       </div>
       <figcaption><span>FIG. 01 <b>DESIGN CONCEPT</b></span><span>ASCII PLATE / GEMINI SOURCE</span></figcaption>
      </figure>
    </section>
    <section className="intent light" id="intent" data-motion="intent">
      <SectionIndex number="01">THE INTENT</SectionIndex>
      <div><p className="eyebrow">A STUDY IN MANUAL OPTICS</p><h2 data-enter>Between the eye<br/>and the <em>world.</em></h2><p className="lead">Before a camera records anything, a lens has already made decisions about the light. LITHIC 01 is a design study in making those decisions visible.</p></div>
      <figure className="intent-diagram" aria-hidden="true" data-illustration><pre id="ascii-light" className="ascii-diagram" style={{"--cols":50}}>{lightPlate()}</pre><figcaption>01 / SIMPLIFIED OPTICAL PATH</figcaption></figure>
    </section>
    <section className="film" id="film" data-motion="film">
      <SectionIndex number="02">THE FILM</SectionIndex>
      <div className="film-sticky">
        <div className="film-screen ascii-surface" data-illustration aria-hidden="true"><pre className="ascii-raster" id="ascii-film">{poster}</pre><video id="film-video" muted playsInline preload="metadata" src="/lithic-gemini-v2.mp4" tabIndex={-1}/></div>
        <div className="film-title"><p className="eyebrow">MACRO STUDY / 02</p><h2>Follow<br/> <span>the light.</span></h2><p>Move through all ten seconds at your own pace. Scroll back to reverse the orbit.</p><p className="film-credit">ASCII REEL / GEMINI SOURCE</p></div>
        <div className="film-bar"><span>FRAME <b id="film-tick">001</b></span><i><b id="film-meter"/></i><span>240 FRAMES / SCROLL</span></div>
      </div>
    </section>
    <section className="anatomy" id="anatomy" data-motion="anatomy">
      <SectionIndex number="03">THE ANATOMY</SectionIndex>
      <div className="anatomy-body"><div className="cut-copy"><p className="eyebrow">EXPLODED VIEW / 03</p><h2 data-enter>Four parts.<br/>One axis.</h2><p className="lead">The outer barrel gives you something to hold; inside, the optical groups and iris do the work. Scroll to pull the assembly apart.</p></div>
      <div className="cut-art ascii-surface" data-illustration aria-hidden="true"><pre className="ascii-diagram" id="ascii-cut" style={{"--cols":68}}>{anatomyPlate()}</pre></div></div>
      <ol className="parts"><li><b>01</b> Focus ring</li><li><b>02</b> Front element</li><li><b>03</b> Iris assembly</li><li><b>04</b> Rear group</li></ol>
    </section>
    <section className="aperture light" id="aperture" data-motion="aperture">
      <SectionIndex number="04">THE IRIS</SectionIndex>
      <div className="iris-panel ascii-surface" data-illustration aria-hidden="true"><pre className="ascii-diagram" id="ascii-iris" style={{"--cols":53}}>{irisPlate()}</pre><span>FIG. 04 / ASCII IRIS</span></div>
      <div className="iris-copy"><p className="eyebrow">THE OPENING IS THE INSTRUMENT</p><h2 data-enter>Less light.<br/><em>More depth.</em></h2><p className="lead">The iris narrows the opening the light passes through. All else equal, a smaller aperture can keep more of a scene acceptably sharp. Here, the blades are drawn in ASCII so you can see the geometry change.</p></div>
    </section>
    <section className="materials" id="materials" data-motion="materials">
      <SectionIndex number="05">THE MATERIALS</SectionIndex>
      <h2 data-enter>Three surfaces.<br/>Three jobs.</h2>
      <div className="swatches">{[['aluminium','01','Anodized aluminium','A low-glare housing with a positive grip.'],['glass','02','Coated optical glass','A warm reflection suggests the coated surface, not the color of the image.'],['index','03','Vermilion index','A single reference mark you can pick out at a glance.']].map(([type,n,title,desc])=><article key={type}><div data-illustration aria-hidden="true" className={'swatch ascii-surface '+type}><pre className="ascii-diagram" style={{'--cols':42}}>{materialPlate(type)}</pre></div><div className="swatch-copy"><span>{n}</span><h3>{title}</h3><p>{desc}</p></div></article>)}</div>
    </section>
    <section className="notes light" id="notes" data-motion="notes">
      <SectionIndex number="06">THE FIELD NOTES</SectionIndex>
      <div><p className="eyebrow">DESIGN INTENT / NOT A PRODUCTION SPEC</p><h2 data-enter>The reference<br/><em>plate.</em></h2><p className="lead">A compact normal prime imagined as a fully mechanical object. These are concept targets, not measured or certified specifications.</p></div>
      <dl><div className="ascii-note" aria-hidden="true">[ L01 ]  +-----+-----+  [ DATA ]</div>{[['Focal length','50 mm concept'],['Focus','Manual rotation'],['Aperture','Nine-blade study'],['Finish','Matte obsidian'],['Status','Design concept only']].map(([k,v])=><div key={k} className="note-row"><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </section>
    <section className="closing" id="sheet" data-motion="closing">
      <div className="closing-reticle ascii-surface" aria-hidden="true"><pre className="ascii-diagram" style={{"--cols":53}}>{irisPlate(.78)}</pre></div>
      <SectionIndex number="07">THE TAKEAWAY</SectionIndex><p className="eyebrow">LITHIC / 01</p><h2 data-enter>Look<br/><em>closer.</em></h2><MotionLink className="cta" href="/lithic-01-field-notes.txt" download>Download field notes</MotionLink><p className="closing-note">A fictional lens. A real design study.</p>
    </section>
  </main>
  <SiteFooter/><Experience/>
</>}
