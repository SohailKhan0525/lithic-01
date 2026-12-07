import Experience from './experience';
import LensPlate from './lens-plate';
import {Action,Header} from './optics-ui';
const swatches=[
 ['metal','01','Anodized aluminium','Fine ridges help you find grip without looking away. A matte surface keeps reflections quiet.'],
 ['glass','02','Coated optical glass','The warm sheen is a reflection at the surface, not a color filter on the result.'],
 ['marking','03','Vermilion index','A single orange reference mark makes the position of the barrel easy to read.'],
];
const parts=[
 ['01','Focus ring','The ridged surface your hand finds first.'],
 ['02','Front element','The first interface between the scene and the lens.'],
 ['03','Iris assembly','Nine overlapping blades change the opening.'],
 ['04','Rear group','The final optical group before the image plane.'],
];
const attributes=[['Focal length','50 mm concept'],['Focus','Manual rotation'],['Aperture','Nine-blade design'],['Finish','Matte obsidian'],['Status','Fictional design study']];
const Angle=({children})=><span className="eyebrow">{children}</span>;
export default function Page(){return <>
 <span id="top"/>
 <a className="skip" href="#main">Skip to content</a>
 <Header/>
 <main id="main">
   <section className="hero wrap-dark" aria-labelledby="title">
    <div className="hero-grid panel wrap"><div className="hero-beam" aria-hidden="true"/>
     <div className="hero-copy">
      <Angle>Independent design study</Angle>
      <h1 id="title">A lens,<br/><em>in motion.</em></h1>
      <p>A fictional 50 mm manual lens, from the first reflection to the smallest moving part.</p>
      <div className="actions"><Action href="#film">Explore the film</Action><Action href="#anatomy" variant="ghost">Explore the cutaway</Action></div>
     </div>
     <div className="hero-media">
       <img src="/film-gemini-poster.webp" alt="The fictional LITHIC lens, with a black ridged barrel and amber glass" width="1280" height="720" fetchPriority="high"/>
       <p className="image-credit"><span>01 / LITHIC</span><span>Gemini film still</span></p>
     </div>
    </div>
    <div className="wrap hero-index"><span>Optical study 001</span><span><i aria-hidden="true"/> 50 mm / Manual focus</span><span>Concept, not a production lens</span></div>
   </section>
   <div className="design-frame">
   <section className="wrap spaced intro" id="intent">
    <div className="intro-heading"><Angle>01 / The intent</Angle><h2 data-reveal>The lens makes<br/>the <em>first decision.</em></h2><p className="lead">Before light reaches the sensor, the lens has already shaped it. This study follows three steps in that journey.</p></div>
    <div className="intents">
     <article className="mini-card panel" data-card><span>01</span><div><h3>Receive</h3><p>Light from the scene reaches the front element.</p></div></article>
     <article className="mini-card panel" data-card><span>02</span><div><h3>Shape</h3><p>The iris decides how much light passes through.</p></div></article>
     <article className="mini-card panel" data-card><span>03</span><div><h3>Resolve</h3><p>The optical groups bring the light toward the image plane.</p></div></article>
    </div>
   </section>
   <section className="film band-dark" id="film" aria-label="The lens film">
    <div className="wrap film-lead"><div><Angle>02 / Macro film</Angle><h2 data-reveal>Follow the light.</h2></div><p>The full ten-second Gemini film. Scroll down to advance, or back up to reverse the shot.</p></div>
    <div className="wrap film-sticky">
     <figure className="film-card panel">
      <div className="film-screen"><video id="film-video" muted playsInline preload="metadata" poster="/film-gemini-poster.webp" src="/lithic-gemini-v2.mp4" aria-label="Gemini film of the LITHIC lens turning slowly"/></div>
      <figcaption className="film-bar"><span>Frame <b id="film-tick">001</b> / 240</span><span className="film-meter" aria-hidden="true"><i id="film-meter"/></span><span>Scroll to explore</span></figcaption>
     </figure>
    </div>
   </section>
   <section className="wrap spaced anatomy" id="anatomy">
    <div className="section-head"><div><Angle>03 / Under the barrel</Angle><h2 data-reveal>Four parts.<br/><em>One axis.</em></h2></div><p className="lead">The barrel sits on the outside. Inside, the iris and two optical groups shape the light. Scroll to separate them.</p></div>
    <div className="cut-art panel" aria-hidden="true"><span className="cut-axis"/><div className="cut-fallback"><LensPlate/></div><div id="cut-render"/><div className="cut-readout"><span>Assembly study</span><span className="cut-progress"><i/></span><span id="cut-step">Assembled</span></div></div>
    <div className="part-grid">{parts.map(([n,part,description])=><article className="part panel" data-card key={n}><span>{n}</span><h3>{part}</h3><p>{description}</p></article>)}</div>
   </section>
   <section className="wrap spaced aperture" id="aperture">
    <div className="iris-panel panel" aria-hidden="true">
      <svg viewBox="0 0 360 360"><defs><clipPath id="iris-clip"><circle cx="180" cy="180" r="121"/></clipPath><radialGradient id="iris-light"><stop stopColor="#ffe1a3"/><stop offset="1" stopColor="#8b3f1c"/></radialGradient></defs><circle cx="180" cy="180" r="164" fill="none" stroke="#957760" strokeDasharray="2 5"/><circle cx="180" cy="180" r="141" fill="#2a231f" stroke="#806254"/><circle cx="180" cy="180" r="118" fill="url(#iris-light)"/><g clipPath="url(#iris-clip)">{Array.from({length:9},(_,i)=><g key={i} transform={'rotate('+i*40+' 180 180)'}><path className="blade" d="M180 49C238 40 301 67 320 118L328 180C257 112 222 124 204 175L200 187C177 177 154 150 154 105Z" fill={i%2?'#43352e':'#362a25'} stroke="#8e7361" strokeWidth=".8"/></g>)}</g><circle cx="180" cy="180" r="121" fill="none" stroke="#ac8f76"/></svg><span>Aperture study / 09 blades</span>
    </div>
    <div><Angle>04 / The iris</Angle><h2 data-reveal>Less light.<br/><em>More depth.</em></h2><p className="lead">An iris narrows the opening as its blades overlap. All else equal, a smaller aperture can keep more of the scene acceptably sharp.</p></div>
   </section>
   <section className="spaced materials" id="materials">
    <div className="wrap section-head"><div><Angle>05 / Material samples</Angle><h2 data-reveal>Built to<br/><em>be handled.</em></h2></div><p className="lead">The barrel, the glass, and the index each do a different job.</p></div>
    <div className="wrap material-viewport" role="region" aria-label="Material samples, scroll horizontally" tabIndex={0}><div className="material-rail">{swatches.map(([type,n,title,description])=><article key={type} className="material-card panel" data-card><div className={'swatch '+type} aria-hidden="true"><i/></div><div className="material-copy"><span>{n}</span><h3>{title}</h3><p>{description}</p></div></article>)}</div></div>
   </section>
   <section className="wrap spaced notes" id="notes">
     <div><Angle>06 / Field notes</Angle><h2 data-reveal>The reference <em>plate.</em></h2><p className="lead">These are design targets for an imagined lens, not measured specifications.</p><div className="actions"><Action href="/lithic-01-field-notes.txt" variant="ink" download>Download field notes</Action></div></div>
     <dl className="spec panel" data-card>{attributes.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
   </section>
   <section className="closing band-dark" id="closing">
    <div className="wrap closing-panel panel"><div className="closing-glow" aria-hidden="true"/><Angle>07 / LITHIC 01</Angle><h2 data-reveal>Look <em>closer.</em></h2><p>A fictional lens. A real design study.</p><Action href="#film" variant="ghost">Return to the film</Action></div>
   </section>
   </div>
 </main>
 <footer className="wrap footer"><a className="brand" href="#top"><i aria-hidden="true"/>LITHIC <sup>01</sup></a><span>Independent optical study</span><a href="#top">Back to top</a></footer>
 <Experience/>
 </>}
