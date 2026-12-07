import Experience from './experience';
export default function Page(){return <>
  <a href="#main" className="skip">Skip to content</a>
  <header id="top"><a className="word" href="#top" aria-label="Lithic, top"><span className="mark"/>LITHIC<span className="registered">01</span></a><nav aria-label="On this page"><a href="#film">The film</a><a href="#anatomy">Anatomy</a><a href="#notes">Field notes</a></nav><span className="head-index">OPTICAL STUDY / 001</span></header>
  <main id="main">
    <section className="hero" data-motion="hero">
      <div className="hero-grid" aria-hidden="true"/>
      <div className="hero-kicker"><i/> INDEPENDENT OPTICAL STUDY <span>FIG. 01</span></div>
      <h1>LITHIC<span>.</span></h1>
      <div className="hero-art" data-illustration aria-hidden="true"><div className="hero-still"/><div id="hero-render"/></div>
      <span className="hero-label">Ø<span>50</span><br/>MANUAL OPTICS</span>
      <div className="hero-bottom"><div><p className="micro">DESIGN CONCEPT / 001</p><p className="hero-tag">Light, held.</p></div><a href="#film" className="cta">Enter the study <span>↓</span></a><p className="micro hero-side">FORM / GLASS / LIGHT<br/>BUILT TO BE EXPLORED</p></div>
    </section>
    <section className="intent light" id="intent" data-motion="intent">
      <div className="section-index"><span>01</span><span>THE INTENT</span></div>
      <div><p className="eyebrow">A STUDY IN MANUAL OPTICS</p><h2 data-enter>Between the eye<br/>and the <em>world.</em></h2><p className="lead">Before a camera records anything, a lens has already made decisions about the light. LITHIC 01 is a design study in making those decisions visible.</p></div>
      <div className="intent-diagram" aria-hidden="true" data-illustration><i/><i/><i/><b>01 / LIGHT PATH</b></div>
    </section>
    <section className="film" id="film" data-motion="film">
      <div className="section-index"><span>02</span><span>THE FILM</span></div>
      <div className="film-sticky">
        <div className="film-screen" data-illustration aria-hidden="true"><div className="film-still"/><video id="film-video" muted playsInline preload="metadata" poster="/film-poster.webp" src="/lithic-film.mp4" /></div>
        <div className="film-title"><p className="eyebrow">MACRO STUDY / 02</p><h2>Follow<br/> the light.</h2><p>Scroll to move through the shot.</p></div>
        <div className="film-bar"><span>FRAME <b id="film-tick">001</b></span><i><b id="film-meter"/></i><span>SCROLL / ↕</span></div>
      </div>
    </section>
    <section className="anatomy" id="anatomy" data-motion="anatomy">
      <div className="section-index"><span>03</span><span>THE ANATOMY</span></div>
      <div className="anatomy-body"><div className="cut-copy"><p className="eyebrow">EXPLODED VIEW / 03</p><h2 data-enter>Four parts.<br/>One axis.</h2><p className="lead">The outer barrel gives you something to hold; inside, the optical groups and iris do the work. Scroll to pull the assembly apart.</p></div>
      <div className="cut-art" data-illustration aria-hidden="true"><span className="cut-line"/><div className="cut-still"><i/><i/><i/><i/></div><div id="cut-render"/></div></div>
      <ol className="parts"><li><b>01</b> Focus ring</li><li><b>02</b> Front element</li><li><b>03</b> Iris assembly</li><li><b>04</b> Rear group</li></ol>
    </section>
    <section className="aperture light" id="aperture" data-motion="aperture">
      <div className="section-index"><span>04</span><span>THE IRIS</span></div>
      <div className="iris-panel" data-illustration aria-hidden="true"><svg viewBox="0 0 360 360"><defs><clipPath id="iris-clip"><circle cx="180" cy="180" r="121"/></clipPath><radialGradient id="iris-glass"><stop stopColor="#ffac5e"/><stop offset="1" stopColor="#69240c"/></radialGradient></defs><circle cx="180" cy="180" r="163" fill="none" stroke="#6c645a"/><circle cx="180" cy="180" r="139" fill="#252421" stroke="#77736b"/><circle cx="180" cy="180" r="118" fill="url(#iris-glass)"/><g clipPath="url(#iris-clip)">{Array.from({length:9},(_,i)=><g key={i} transform={'rotate('+i*40+' 180 180)'}><path className="blade" d="M180 49C238 40 301 67 320 118L328 180C257 112 222 124 204 175L200 187C177 177 154 150 154 105Z" fill={i%2?'#3a3934':'#292824'} stroke="#78716a" strokeWidth=".6" /></g>)}</g><circle cx="180" cy="180" r="121" fill="none" stroke="#a6a094"/></svg><span>FIG. 04 &nbsp; / &nbsp; IRIS GEOMETRY</span></div>
      <div className="iris-copy"><p className="eyebrow">THE OPENING IS THE INSTRUMENT</p><h2 data-enter>Less light.<br/><em>More depth.</em></h2><p className="lead">The iris narrows the opening the light passes through. All else equal, a smaller aperture can keep more of a scene acceptably sharp. Here, the blades are drawn in code so you can see the geometry change.</p></div>
    </section>
    <section className="materials" id="materials" data-motion="materials">
      <div className="section-index"><span>05</span><span>THE MATERIALS</span></div>
      <h2 data-enter>Three surfaces.<br/>Three jobs.</h2>
      <div className="swatches">{[['aluminium','01','Anodized aluminium','A low-glare housing with a positive grip.'],['glass','02','Coated optical glass','A warm reflection suggests the coated surface, not the color of the image.'],['index','03','Vermilion index','A single reference mark you can pick out at a glance.']].map(([type,n,title,desc])=><article key={type}><div data-illustration aria-hidden="true" className={'swatch '+type}/><div className="swatch-copy"><span>{n}</span><h3>{title}</h3><p>{desc}</p></div></article>)}</div>
    </section>
    <section className="notes light" id="notes" data-motion="notes">
      <div className="section-index"><span>06</span><span>THE FIELD NOTES</span></div>
      <div><p className="eyebrow">DESIGN INTENT / NOT A PRODUCTION SPEC</p><h2 data-enter>The reference<br/><em>plate.</em></h2><p className="lead">A compact normal prime imagined as a fully mechanical object. These are concept targets, not measured or certified specifications.</p></div>
      <dl>{[['Focal length','50 mm concept'],['Focus','Manual rotation'],['Aperture','Nine-blade study'],['Finish','Matte obsidian'],['Status','Design concept only']].map(([k,v])=><div key={k} className="note-row"><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </section>
    <section className="closing" id="sheet" data-motion="closing">
      <div className="section-index"><span>07</span><span>THE TAKEAWAY</span></div><p className="eyebrow">LITHIC / 01</p><h2 data-enter>Look<br/><em>closer.</em></h2><a className="cta" href="/lithic-01-field-notes.txt" download>Download field notes <span>↓</span></a><p className="closing-note">A fictional lens. A real design study.</p>
    </section>
  </main>
  <footer><a className="word" href="#top"><span className="mark"/>LITHIC<span className="registered">01</span></a><span>INDEPENDENT DESIGN STUDY</span><a href="#top">BACK TO TOP ↑</a></footer><Experience/>
</>}
