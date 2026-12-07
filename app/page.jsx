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
      <Angle>Lens concept / 50 mm</Angle>
      <h1 id="title">A lens,<br/><span className="headline-line">laid bare.</span></h1>
      <p>Turn a fictional manual lens through the light, then see how the glass and iris fit together.</p>
      <div className="actions"><Action href="#film">Watch the film</Action><Action href="#anatomy" variant="ghost">See inside</Action></div>
     </div>
     <div className="hero-media">
       <img src="/film-gemini-poster.webp" alt="The fictional LITHIC lens, with a black ridged barrel and amber glass" width="1280" height="720" fetchPriority="high"/>
       <p className="image-credit"><span>01 / LITHIC</span><span>Gemini film still</span></p>
     </div>
    </div>
    <div className="wrap hero-index"><span>01 / The prototype</span><span><i aria-hidden="true"/> Manual focus</span><span>Independent design study</span></div>
   </section>
   <div className="design-frame">
   <section className="wrap spaced intro" id="intent">
    <div className="intro-heading"><Angle>01 / Light path</Angle><h2 data-reveal>From glass<br/>to <span className="headline-line">focus.</span></h2><p className="lead">Light takes three steps through a lens before it forms an image.</p></div>
    <div className="intents">
     <article className="mini-card panel" data-card><span>01</span><div><h3>Gather</h3><p>The front element bends incoming light.</p></div></article>
     <article className="mini-card panel" data-card><span>02</span><div><h3>Limit</h3><p>The iris controls how much light gets through.</p></div></article>
     <article className="mini-card panel" data-card><span>03</span><div><h3>Focus</h3><p>The glass groups bring that light into focus at the image plane.</p></div></article>
    </div>
   </section>
   <section className="film band-dark" id="film" aria-label="The lens film">
    <div className="wrap film-lead"><div><Angle>02 / The film</Angle><h2 data-reveal>One turn around<br/>the lens.</h2></div><p>Scroll down to turn the lens. Scroll back up to reverse the shot. Ten seconds, generated in Gemini. <a href="/lithic-gemini-v2.mp4">Open original film</a>.</p></div>
    <div className="wrap film-sticky">
     <figure className="film-card panel">
      <div className="film-screen">
        <img src="/film-gemini-poster.webp" width="1280" height="720" loading="lazy" alt="LITHIC lens in the opening shot of the Gemini film"/>
        <canvas id="film-frames" width="480" height="270" role="img" aria-label="Scroll-controlled frames from the Gemini lens film"/>
      </div>
      <figcaption className="film-bar"><span>Frame <b id="film-tick">001</b> / 240</span><span className="film-meter" aria-hidden="true"><i id="film-meter"/></span><span>Scroll to explore</span></figcaption>
     </figure>
    </div>
   </section>
   <section className="wrap spaced anatomy" id="anatomy">
    <div className="section-head"><div><Angle>03 / Cutaway</Angle><h2 data-reveal>Four parts.<br/><span className="headline-line">One axis.</span></h2></div><p className="lead">Scroll to pull the focus ring, front element, iris, and rear group apart.</p></div>
    <div className="cut-art panel" aria-hidden="true"><span className="cut-axis"/><div className="cut-fallback"><LensPlate/></div><div id="cut-render"/><div className="cut-readout"><span>Assembly study</span><span className="cut-progress"><i/></span><span id="cut-step">Assembled</span></div></div>
    <div className="part-grid">{parts.map(([n,part,description])=><article className="part panel" data-card key={n}><span>{n}</span><h3>{part}</h3><p>{description}</p></article>)}</div>
   </section>
   <section className="wrap spaced aperture" id="aperture">
    <div className="iris-panel panel" aria-hidden="true">
      <svg viewBox="0 0 360 360"><defs><clipPath id="iris-clip"><circle cx="180" cy="180" r="121"/></clipPath><radialGradient id="iris-light"><stop stopColor="#ffe1a3"/><stop offset="1" stopColor="#8b3f1c"/></radialGradient></defs><circle cx="180" cy="180" r="164" fill="none" stroke="#957760" strokeDasharray="2 5"/><circle cx="180" cy="180" r="141" fill="#2a231f" stroke="#806254"/><circle cx="180" cy="180" r="118" fill="url(#iris-light)"/><g clipPath="url(#iris-clip)">{Array.from({length:9},(_,i)=><g key={i} transform={'rotate('+i*40+' 180 180)'}><path className="blade" d="M180 49C238 40 301 67 320 118L328 180C257 112 222 124 204 175L200 187C177 177 154 150 154 105Z" fill={i%2?'#43352e':'#362a25'} stroke="#8e7361" strokeWidth=".8"/></g>)}</g><circle cx="180" cy="180" r="121" fill="none" stroke="#ac8f76"/></svg><span>Aperture study / 09 blades</span>
    </div>
    <div><Angle>04 / The iris</Angle><h2 data-reveal>Watch the iris<br/><span className="headline-line">close.</span></h2><p className="lead">Nine blades overlap as the opening narrows. A smaller opening lets in less light and can bring more of the scene into focus.</p></div>
   </section>
   <section className="spaced materials" id="materials">
    <div className="wrap section-head"><div><Angle>05 / Material samples</Angle><h2 data-reveal>Metal, glass,<br/><span className="headline-line">and a mark.</span></h2></div><p className="lead">Three materials you can pick out by sight or touch.</p></div>
    <div className="wrap material-viewport" role="region" aria-label="Material samples, scroll horizontally" tabIndex={0}><div className="material-rail">{swatches.map(([type,n,title,description])=><article key={type} className="material-card panel" data-card><div className={'swatch '+type} aria-hidden="true"><i/></div><div className="material-copy"><span>{n}</span><h3>{title}</h3><p>{description}</p></div></article>)}</div></div>
   </section>
   <section className="wrap spaced notes" id="notes">
     <div><Angle>06 / Field notes</Angle><h2 data-reveal>The lens<br/><span className="headline-line">on paper.</span></h2><p className="lead">Proposed specifications for the concept, not production measurements.</p><div className="actions"><Action href="/lithic-01-field-notes.txt" variant="ink" download>Download field notes</Action></div></div>
     <dl className="spec panel" data-card>{attributes.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
   </section>
   <section className="closing band-dark" id="closing">
    <div className="wrap closing-panel panel"><div className="closing-glow" aria-hidden="true"/><Angle>07 / LITHIC 01</Angle><h2 data-reveal>Look <span className="headline-line">closer.</span></h2><p>Turn the lens again, or take the field notes with you.</p><div className="actions"><Action href="#film" variant="ghost">Replay the film</Action><Action href="/lithic-01-field-notes.txt" variant="ghost" download>Download notes</Action></div></div>
   </section>
   </div>
 </main>
 <footer className="wrap footer"><a className="brand" href="#top"><i aria-hidden="true"/>LITHIC <sup>01</sup></a><span>Independent optical study</span><a href="#top">Back to top</a></footer>
 <Experience/>
 </>}
