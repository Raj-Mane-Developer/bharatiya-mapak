import React, { useMemo, useState } from 'react';
import { ExplanationModal, ExplanationContent } from './ExplanationModal';
import { AccurateInstrument2D } from './AccurateInstrument2D';
import { Calculator, CheckCircle2, CircleHelp, Gauge, Lightbulb, Microscope, Move3d, Ruler, ScanLine, Sparkles, Waves } from 'lucide-react';

const clamp = (n:number, min:number, max:number) => Math.min(max, Math.max(min, n));
const rad = (deg:number) => deg * Math.PI / 180;
const deg = (r:number) => r * 180 / Math.PI;
const fmt = (n:number, digits=3) => Number.isFinite(n) ? Number(n.toFixed(digits)).toString() : '—';

function ToolCard({icon, title, subtitle, children}:{icon:React.ReactNode,title:string,subtitle:string,children:React.ReactNode}){
  return <section className="tool-card">
    <div className="tool-card-head"><div className="tool-icon">{icon}</div><div><h2>{title}</h2><p>{subtitle}</p></div></div>
    {children}
  </section>
}

function Field({label,value,onChange,unit,min=-Infinity,max=Infinity,step=0.1}:{label:string,value:number,onChange:(v:number)=>void,unit?:string,min?:number,max?:number,step?:number}){
  return <label className="field"><span>{label}</span><div className="field-input"><input type="number" value={value} min={min} max={max} step={step} onChange={e=>onChange(Number(e.target.value))}/>{unit&&<b>{unit}</b>}</div></label>
}

export const ModernToolsPage:React.FC = () => {
  const [active, setActive] = useState('prism');
  const [explanation, setExplanation] = useState<ExplanationContent|null>(null);
  const tabs = [
    ['prism','Prism Lab'],['mirror','Mirror Lab'],['lens','Lens Lab'],['vernier','Vernier Caliper'],['screw','Screw Gauge'],['unit','Quick Converter']
  ];
  return <div className="modern-page modern-lab-page">
    <div className="modern-hero">
      <div className="eyebrow"><Sparkles size={15}/> MODERN MEASUREMENT & OPTICS LAB</div>
      <h1>Measure. Simulate. Understand.</h1>
      <p>Interactive tools that connect classical measurement ideas with the instruments and equations used in a modern physics lab.</p>
      <div className="hero-pills"><span>SI-aware calculations</span><span>Live diagrams</span><span>Formula + explanation</span><span>Classroom ready</span></div>
    </div>
    <div className="tool-tabs">{tabs.map(([id,label])=><button key={id} onClick={()=>setActive(id)} className={active===id?'active':''}>{label}</button>)}</div>
    {active==='prism'&&<PrismTool onExplain={setExplanation}/>}
    {active==='mirror'&&<MirrorTool onExplain={setExplanation}/>}
    {active==='lens'&&<LensTool onExplain={setExplanation}/>}
    {active==='vernier'&&<VernierTool onExplain={setExplanation}/>}
    {active==='screw'&&<ScrewTool onExplain={setExplanation}/>}
    {active==='unit'&&<QuickConverter onExplain={setExplanation}/>}
    <ModernInstrumentGallery />
    <ExplanationModal content={explanation} onClose={()=>setExplanation(null)}/>
    <div className="accuracy-note"><CheckCircle2 size={18}/><div><b>Accuracy note</b><p>The calculators use standard textbook equations and SI relationships. Experimental readings still depend on calibration, zero error, alignment, temperature, instrument resolution and measurement technique.</p></div></div>
  </div>
}

function ModernInstrumentGallery(){
 const [explanation,setExplanation]=useState<ExplanationContent|null>(null);
 const items=[
  {name:'Prism spectrometer',desc:'Measures prism angle and minimum deviation to determine refractive index.',formula:'n = sin((A + δₘ)/2) / sin(A/2)',type:'modern-prism',content:{title:'Prism Spectrometer',operation:'Set the prism on the table, align the spectrometer, take the prism-angle reading and then measure the minimum-deviation position.',principle:'At minimum deviation, n = sin[(A + δₘ)/2] / sin(A/2).',reading:'Use the measured prism angle and the measured minimum deviation, with consistent angular units.',limitations:'Collimation, least-count, prism quality, alignment and reading errors affect the result.'}},
  {name:'Plane mirror',desc:'Uses specular reflection to form a virtual, upright image of equal size.',formula:'i = r',type:'modern-mirror',content:{title:'Plane Mirror',operation:'Place the mirror vertically and use a ray or object marker to trace incident and reflected directions.',principle:'The angle of incidence equals the angle of reflection: i = r.',reading:'Measure angles from the normal, not from the mirror surface.',limitations:'Surface quality, alignment and parallax affect practical measurements.'}},
  {name:'Concave / convex mirror',desc:'Curved mirrors change ray direction according to focal length and object position.',formula:'1/f = 1/do + 1/di',type:'modern-mirror',content:{title:'Spherical Mirrors',operation:'Identify the mirror type, set the object position and locate the image or calculate it from the mirror equation.',principle:'For the ideal spherical-mirror model, 1/f = 1/do + 1/di and m = -di/do.',reading:'Apply the sign convention consistently and distinguish real from virtual images.',limitations:'Paraxial approximation; spherical aberration and experimental alignment are not modeled.'}},
  {name:'Vernier caliper',desc:'Measures outside/inside dimensions and depth with a fine auxiliary scale.',formula:'LC = 1 MSD − 1 VSD',type:'vernier',content:{title:'Vernier Caliper',operation:'Clean the jaws, check zero, gently hold the object with the correct jaws and read the main and vernier scales.',principle:'The vernier provides a finer subdivision; for a direct vernier LC = 1 MSD − 1 VSD.',reading:'Read the main scale first, then the coincident vernier division and apply zero correction.',limitations:'Jaw alignment, zero error and parallax affect the reading.'}},
  {name:'Micrometer screw gauge',desc:'Measures small thicknesses or diameters by converting rotation into linear motion.',formula:'LC = pitch / divisions',type:'screw',content:{title:'Micrometer Screw Gauge',operation:'Check zero, place the object between anvil and spindle and use the ratchet for controlled contact.',principle:'One revolution advances the spindle by the screw pitch; LC = pitch/divisions.',reading:'Observed = main-scale reading + circular-scale reading × least count, followed by zero correction.',limitations:'Backlash, contact force, temperature and calibration affect precision.'}},
  {name:'Digital balance',desc:'Uses an electronic load-cell system to infer mass from force and calibration.',formula:'F ≈ mg',type:'modern-balance',content:{title:'Digital Balance',operation:'Level and tare the balance, place the object centrally and wait for the displayed reading to stabilize.',principle:'A load cell senses force and electronics convert the calibrated signal to a mass reading.',reading:'Record only after the display stabilizes and use the balance resolution as the practical reporting limit.',limitations:'Calibration, vibration, airflow and temperature can affect readings.'}},
  {name:'Digital thermometer',desc:'Uses a temperature-sensitive sensor and electronics to display temperature.',formula:'T in °C, K or °F',type:'modern-thermometer',content:{title:'Digital Thermometer',operation:'Select the required mode, place the sensor correctly in the medium and wait for thermal equilibrium.',principle:'A calibrated sensor changes an electrical property with temperature; electronics convert it to a temperature value.',reading:'Read after stabilization and note the unit and instrument resolution.',limitations:'Response time, sensor placement and calibration affect accuracy.'}},
  {name:'Theodolite',desc:'Measures horizontal and vertical angles for surveying and alignment.',formula:'Angle = reading₂ − reading₁',type:'modern-theodolite',content:{title:'Theodolite',operation:'Set up over the station, level the instrument, sight the first target, record the circle reading, then sight the second target.',principle:'Angular differences are obtained from graduated horizontal and vertical circles.',reading:'Use face-left/face-right observations when required to reduce systematic error.',limitations:'Centering, leveling, collimation and atmospheric conditions affect field accuracy.'}},
  {name:'Stopwatch / frequency timer',desc:'Measures elapsed time; frequency is cycles per second.',formula:'f = 1/T',type:'modern-stopwatch',content:{title:'Stopwatch / Frequency Timer',operation:'Start and stop the timer at defined events, or count cycles over a measured interval.',principle:'Frequency is the reciprocal of period: f = 1/T.',reading:'For repeated events, timing many cycles and dividing by the number of cycles reduces reaction-time influence.',limitations:'Manual reaction time and timer resolution limit simple stopwatch measurements.'}},
  {name:'Laser distance meter',desc:'Uses emitted light and timing or phase information to estimate distance.',formula:'d ≈ ct/2',type:'modern-laser',content:{title:'Laser Distance Meter',operation:'Aim at a suitable target, keep the device steady and trigger the measurement according to the instrument’s mode.',principle:'For time-of-flight systems, distance is related to light travel time by d ≈ ct/2.',reading:'Use the correct reference edge and target mode before recording the displayed distance.',limitations:'Reflectivity, obstructions, beam alignment and environmental conditions affect measurements.'}},
  {name:'Graduated cylinder',desc:'Measures liquid volume from a calibrated scale and meniscus reading.',formula:'V = scale reading',type:'modern-cylinder',content:{title:'Graduated Cylinder',operation:'Place the cylinder upright, add the liquid and read the bottom of the meniscus at eye level for water-like liquids.',principle:'The calibrated volume markings relate liquid height to volume for the vessel geometry.',reading:'Read at eye level and use the instrument’s stated graduation as the resolution.',limitations:'Meniscus shape, parallax, temperature and cylinder calibration affect the volume.'}},
  {name:'Spring balance',desc:'Measures force or weight using extension of a calibrated spring.',formula:'F = kx',type:'modern-spring',content:{title:'Spring Balance',operation:'Zero the balance, hang the load without jerking and read the pointer after oscillations settle.',principle:'Within the elastic range, Hooke’s law gives F = kx.',reading:'Read force from the calibrated scale and do not exceed the rated range.',limitations:'Elastic hysteresis, spring fatigue and overload affect calibration.'}},
 ];
 return <section className="instrument-gallery"><div className="gallery-head"><div><div className="eyebrow dark"><Microscope size={14}/> MODERN INSTRUMENTS</div><h2>More instruments — with working diagrams</h2></div><p>Every model now has a technical 2D view and a separate explanation button, so the gallery works as a classroom reference as well as a visual showcase.</p></div><div className="instrument-grid">{items.map(item=><article className="instrument-card" key={item.name}><div className="rounded-lg overflow-hidden border border-[#E2D7C3] bg-[#FCFAF2] mb-3"><AccurateInstrument2D type={item.type}/></div><div className="instrument-orb"><Gauge size={21}/></div><h3>{item.name}</h3><p>{item.desc}</p><code>{item.formula}</code><button className="mt-3 px-3 py-2 rounded-lg bg-[#5B2333] text-white text-xs font-bold flex items-center gap-2" onClick={()=>setExplanation(item.content)}><CircleHelp size={14}/> How it works & how to operate</button></article>)}</div><ExplanationModal content={explanation} onClose={()=>setExplanation(null)}/></section>
}


function PrismTool({onExplain}:{onExplain:(c:ExplanationContent)=>void}){
  const [A,setA]=useState(60), [n,setN]=useState(1.50), [i,setI]=useState(50);
  const safeAsin = (x:number) => Math.asin(clamp(x,-1,1));
  const r = safeAsin(Math.sin(rad(i))/n);
  const emergenceArg = Math.sin(rad(A-r))*n;
  const physicallyPossible = Math.abs(emergenceArg) <= 1;
  const e = safeAsin(emergenceArg);
  const delta = physicallyPossible ? deg(rad(i)+rad(e)-rad(A)) : NaN;
  const minDelta = deg(2*Math.asin(n*Math.sin(rad(A)/2))-rad(A));
  const minIncidence = deg(Math.asin(n*Math.sin(rad(A)/2)));
  const [showTheory,setShowTheory]=useState(true);
  return <ToolCard icon={<Waves/>} title="Prism Lab" subtitle="Explore refraction, deviation and minimum-deviation conditions.">
    <div className="tool-grid two">
      <div>
        <Field label="Prism angle A" value={A} onChange={v=>setA(clamp(v,1,89))} unit="°" min={1} max={89} step={1}/>
        <Field label="Refractive index n" value={n} onChange={v=>setN(clamp(v,1.01,3))} min={1.01} max={3} step={0.01}/>
        <Field label="Angle of incidence i" value={i} onChange={v=>setI(clamp(v,0.1,89.9))} unit="°" min={0.1} max={89.9} step={0.5}/>
        <div className="result-grid"><div><small>Refraction r₁</small><strong>{fmt(deg(r),2)}°</strong></div><div><small>Emergence e</small><strong>{physicallyPossible?`${fmt(deg(e),2)}°`:'TIR'}</strong></div><div><small>Deviation δ</small><strong>{fmt(delta,2)}°</strong></div><div><small>Minimum δₘ</small><strong>{fmt(minDelta,2)}°</strong></div></div><div className={`state-note ${physicallyPossible?'valid':'warning'}`}><b>{physicallyPossible?'Ray condition valid':'Total internal reflection condition'}</b><span>{physicallyPossible?'The selected angles produce a real emergent ray in this simplified model.':'The selected incidence/prism combination does not produce an emergent ray at the second face; adjust A, n or i.'}</span></div>
      </div>
      <div className="diagram prism-diagram"><svg viewBox="0 0 500 300" role="img" aria-label="Interactive prism ray diagram">
        <polygon points="250,35 105,255 395,255" className="glass-shape"/>
        <line x1="20" y1="205" x2="250" y2="205" className="ray incident"/>
        <line x1="250" y1="205" x2="395" y2="255" className="ray inside"/>
        <line x1="395" y1="255" x2="480" y2="225" className="ray emergent"/>
        <line x1="250" y1="205" x2="250" y2="85" className="normal"/>
        <text x="26" y="195">incident ray</text><text x="333" y="286">emergent ray</text><text x="247" y="25">A</text>
      </svg><div className="diagram-caption">The ray bends toward the normal on entering glass and away from the normal on leaving it.</div></div>
    </div>
    <div className="explain-box"><button onClick={()=>setShowTheory(!showTheory)}><Lightbulb size={16}/> How it works</button>{showTheory&&<div><p><b>Snell's law:</b> n₁ sin i = n₂ sin r. The prism's total deviation is δ = i + e − A.</p><p>At minimum deviation, the path is symmetric: <b>i = e</b> and <b>r₁ = r₂ = A/2</b>. Therefore <b>n = sin[(A + δₘ)/2] / sin(A/2)</b>.</p><p className="micro-note">For a real spectrometer, use the measured angle of minimum deviation and the prism angle; avoid treating a tabulated refractive index as a substitute for the measurement.</p></div>}</div>
  </ToolCard>
}

function MirrorTool({onExplain}:{onExplain:(c:ExplanationContent)=>void}){
  const [type,setType]=useState<'concave'|'convex'|'plane'>('concave'); const [f,setF]=useState(15); const [do_,setDo]=useState(30); const [ho,setHo]=useState(5);
  const signedF = type==='concave'?f:type==='convex'?-f:Infinity;
  const di = type==='plane' ? -do_ : 1/(1/signedF-1/do_);
  const m = type==='plane' ? 1 : -di/do_;
  const hi=ho*m;
  const label = type==='plane'?'virtual, upright, same size':(di>0?(hi<0?'real, inverted':'real, upright'):(hi>0?'virtual, upright':'virtual, inverted'));
  return <ToolCard icon={<ScanLine/>} title="Mirror Lab" subtitle="Predict image distance, magnification and image character using the Cartesian sign convention.">
    <div className="tool-grid two"><div>
      <div className="segmented">{(['concave','convex','plane'] as const).map(x=><button className={type===x?'selected':''} onClick={()=>setType(x)} key={x}>{x[0].toUpperCase()+x.slice(1)}</button>)}</div>
      {type!=='plane'&&<Field label="Focal length |f|" value={f} onChange={v=>setF(clamp(v,0.1,1000))} unit="cm" min={0.1} step={0.1}/>}<Field label="Object distance" value={do_} onChange={v=>setDo(clamp(v,0.1,1000))} unit="cm" min={0.1} step={0.1}/><Field label="Object height" value={ho} onChange={v=>setHo(clamp(v,0.1,100))} unit="cm" min={0.1} step={0.1}/>
      <div className="result-grid"><div><small>Image distance dᵢ</small><strong>{fmt(di,2)} cm</strong></div><div><small>Magnification m</small><strong>{fmt(m,3)}×</strong></div><div><small>Image height hᵢ</small><strong>{fmt(hi,2)} cm</strong></div><div><small>Character</small><strong className="small-result">{label}</strong></div></div>
    </div><MirrorDiagram type={type} do_={do_} di={di}/></div>
    <div className="explain-box"><button onClick={()=>onExplain({title:"Mirror Lab",operation:"Choose the mirror type, set focal length and object distance, then inspect the calculated image position and magnification.",principle:"For spherical mirrors, 1/f = 1/do + 1/di and m = -di/do under the sign convention used by this model.",reading:"Use signed distances consistently. Concave and convex mirrors use opposite focal-length signs.",limitations:"Ideal paraxial spherical-mirror model; real mirrors have finite aperture and optical aberrations."})}><Lightbulb size={16}/> How it works</button><div><p><b>Mirror equation:</b> 1/f = 1/dₒ + 1/dᵢ. <b>Magnification:</b> m = hᵢ/hₒ = −dᵢ/dₒ. For spherical mirrors, the small-angle approximation gives <b>R = 2f</b>.</p><p>Plane mirrors form virtual, upright images of the same size at the same distance behind the mirror as the object is in front.</p></div></div>
  </ToolCard>
}

function MirrorDiagram({type,do_,di}:{type:'concave'|'convex'|'plane',do_:number,di:number}){
  const safeDi = Number.isFinite(di) ? di : 0;
  const scale=150/Math.max(40,Math.abs(do_),Math.abs(safeDi));
  const ox=250-Math.min(175,Math.max(45,do_*scale));
  const ix=type==='plane' ? 250+Math.min(175,do_*scale) : 250+(safeDi<0?-Math.min(175,Math.abs(safeDi)*scale):Math.min(175,Math.abs(safeDi)*scale));
  const imageVirtual=type==='plane'||safeDi<0;
  const imageX=Math.max(55,Math.min(445,ix));
  const mirrorX=250;
  const mirrorPath=type==='concave'?'M250 62 Q214 136 250 212':'M250 62 Q286 136 250 212';
  return <div className="diagram mirror-diagram">
    <svg viewBox="0 0 500 300" role="img" aria-label="Interactive mirror ray diagram showing object, image and polished reflecting surface">
      <defs><linearGradient id="mirrorMetal" x1="0" x2="1"><stop offset="0" stopColor="#8f6b48"/><stop offset=".45" stopColor="#f5df9b"/><stop offset="1" stopColor="#7b4d34"/></linearGradient></defs>
      <line x1="28" y1="220" x2="472" y2="220" className="axis"/>
      {type==='plane' ? <><line x1="250" y1="48" x2="250" y2="248" stroke="#6f3446" strokeWidth="13"/><line x1="242" y1="48" x2="242" y2="248" stroke="url(#mirrorMetal)" strokeWidth="5"/></> : <><path d={mirrorPath} fill="none" stroke="#6f3446" strokeWidth="15"/><path d={mirrorPath} fill="none" stroke="url(#mirrorMetal)" strokeWidth="5"/></>}
      <line x1={ox} y1="220" x2={ox} y2="112" className="object-ray"/><polygon points={`${ox-7},122 ${ox+7},122 ${ox},102`} fill="#b5651d"/>
      <line x1={imageX} y1="220" x2={imageX} y2={imageVirtual?150:112} className="image-ray" strokeDasharray={imageVirtual?'7 6':undefined}/><polygon points={`${imageX-7},${imageVirtual?160:122} ${imageX+7},${imageVirtual?160:122} ${imageX},${imageVirtual?180:102}`} fill="#5b2333"/>
      <line x1={ox} y1="112" x2={mirrorX} y2="112" className="ray-light"/><line x1={mirrorX} y1="112" x2={imageX} y2={imageVirtual?150:112} className="ray-light" strokeDasharray={imageVirtual?'7 6':undefined}/>
      <text x="34" y="210">principal axis</text>
      <text x={Math.max(35,ox-18)} y="96" className="diagram-label object-label">OBJECT (O)</text>
      <text x={Math.min(390,imageX+8)} y={imageVirtual?145:96} className="diagram-label image-label">IMAGE (I)</text>
      <text x="275" y="70" className="polished-label">POLISHED / REFLECTING SURFACE</text>
      <text x="275" y="88" className="mirror-type-label">{type==='concave'?'Concave mirror':type==='convex'?'Convex mirror':'Plane mirror'}</text>
      <g transform="translate(34 260)"><rect width="432" height="25" rx="12" fill="#fff8e8" stroke="#dccb9e"/><circle cx="15" cy="12" r="5" fill="#b5651d"/><text x="28" y="16">Object</text><circle cx="92" cy="12" r="5" fill="#5b2333"/><text x="105" y="16">Image</text><line x1="170" y1="12" x2="195" y2="12" stroke="#c9a227" strokeWidth="5"/><text x="203" y="16">polished reflecting face</text></g>
    </svg><div className="diagram-caption">Object is shown in copper; image in burgundy. Dashed image = virtual. Gold edge marks the polished reflecting face.</div>
  </div>
}

function LensTool({onExplain}:{onExplain:(c:ExplanationContent)=>void}){
 const [type,setType]=useState<'biconvex'|'biconcave'|'planoconvex'|'planoconcave'|'convexmeniscus'|'concavemeniscus'>('biconvex');
 const [f,setF]=useState(10),[do_,setDo]=useState(30),[ho,setHo]=useState(4);
 const converging=['biconvex','planoconvex','convexmeniscus'].includes(type);
 const signedF=converging?Math.abs(f):-Math.abs(f);
 const di=1/(1/signedF-1/do_); const m=-di/do_; const hi=ho*m; const power=1/(signedF/100);
 const labels:Record<string,string>={biconvex:'Biconvex — converging',biconcave:'Biconcave — diverging',planoconvex:'Plano-convex — converging',planoconcave:'Plano-concave — diverging',convexmeniscus:'Convex meniscus — converging',concavemeniscus:'Concave meniscus — diverging'};
 const lensOptions=['biconvex','biconcave','planoconvex','planoconcave','convexmeniscus','concavemeniscus'] as const;
 return <ToolCard icon={<Move3d/>} title="Lens Lab" subtitle="Select the lens type, then explore focal length, image formation, magnification and optical power.">
   <div className="segmented lens-type-grid">{lensOptions.map(x=><button className={type===x?'selected':''} onClick={()=>setType(x)} key={x}>{labels[x]}</button>)}</div>
   <div className="tool-grid two"><div>
     <div className="result-grid" style={{marginTop:0,marginBottom:14}}><div><small>Lens type</small><strong className="small-result">{labels[type]}</strong></div><div><small>Optical behaviour</small><strong className="small-result">{converging?'Converging':'Diverging'}</strong></div></div>
     <Field label="Focal length |f|" value={f} onChange={v=>setF(clamp(v,0.1,1000))} unit="cm" min={0.1}/>
     <Field label="Object distance" value={do_} onChange={v=>setDo(clamp(v,0.1,1000))} unit="cm" min={0.1}/>
     <Field label="Object height" value={ho} onChange={v=>setHo(clamp(v,0.1,100))} unit="cm" min={0.1}/>
     <div className="result-grid"><div><small>Image distance</small><strong>{fmt(di,2)} cm</strong></div><div><small>Magnification</small><strong>{fmt(m,3)}×</strong></div><div><small>Image height</small><strong>{fmt(hi,2)} cm</strong></div><div><small>Power</small><strong>{fmt(power,2)} D</strong></div></div>
   </div><LensDiagram type={type} do_={do_} di={di}/></div>
   <div className="explain-box"><button onClick={()=>onExplain({title:"Lens Lab",operation:`Select the lens type (${labels[type]}), set focal length, object distance and object height. The model calculates image distance, magnification, image height and optical power.`,principle:"The thin-lens equation is 1/f = 1/do + 1/di. Converging lenses use positive focal length and diverging lenses use negative focal length under this model. Optical power is P = 1/f when f is in metres.",reading:"Use a consistent sign convention. Negative image distance indicates a virtual image in this model; negative magnification indicates an inverted image.",limitations:"Ideal thin-lens model; real lenses also depend on thickness, surface curvature, refractive index, aperture, aberrations and wavelength."})}><Lightbulb size={16}/> How it works</button><div><p><b>Common lens forms:</b> biconvex, biconcave, plano-convex, plano-concave and meniscus lenses. Convex/converging lenses normally have positive focal length; concave/diverging lenses have negative focal length under the chosen sign convention.</p><p><b>Lens equation:</b> 1/f = 1/dₒ + 1/dᵢ and <b>power P = 1/f</b> with f in metres.</p></div></div>
 </ToolCard>
}

function LensDiagram({type,do_,di}:{type:string,do_:number,di:number}){
 const scale=150/Math.max(40,Math.abs(do_),Math.abs(di)); const ox=250-Math.min(160,do_*scale); const ix=250+(di<0?-Math.min(160,Math.abs(di)*scale):Math.min(160,Math.abs(di)*scale));
 const path=type.includes('biconvex')||type==='planoconvex'||type==='convexmeniscus'?'M250 48 Q218 140 250 232 Q282 140 250 48':type.includes('biconcave')||type==='planoconcave'||type==='concavemeniscus'?'M250 48 Q278 140 250 232 Q222 140 250 48':'M250 48 L250 232';
 return <div className="diagram lens-diagram"><svg viewBox="0 0 500 280"><line x1="30" y1="210" x2="470" y2="210" className="axis"/><path d={path} className="lens-shape"/><line x1={ox} y1="210" x2={ox} y2="100" className="object-ray"/><line x1={ox} y1="100" x2="250" y2="100" className="ray-light"/><line x1="250" y1="100" x2={ix} y2={di>0?165:70} className="ray-light"/><line x1={ox} y1="100" x2={ix} y2={di>0?165:70} className="ray-light dashed"/><text x="220" y="34">{type.includes('concave')?'Diverging':'Converging'} lens</text><text x="35" y="200">principal axis</text><text x={Math.max(35,ox-8)} y="92">O</text><text x={Math.min(450,ix+5)} y={di>0?165:70}>I</text></svg><div className="diagram-caption">Schematic only — ray paths are illustrative and not drawn to optical scale.</div></div>
}

function VernierTool({onExplain}:{onExplain:(c:ExplanationContent)=>void}){
 const [msd,setMsd]=useState(1),[vsd,setVsd]=useState(0.9),[msr,setMsr]=useState(12),[coinc,setCoinc]=useState(6),[zero,setZero]=useState(0);
 const lc=msd-vsd; const reading=msr+coinc*lc; const corrected=reading-zero;
 return <ToolCard icon={<Ruler/>} title="Vernier Caliper" subtitle="Calculate least count, observed reading and zero-corrected measurement."><div className="tool-grid two"><div><Field label="1 main-scale division" value={msd} onChange={setMsd} unit="mm" min={0.001} step={0.01}/><Field label="1 vernier division" value={vsd} onChange={setVsd} unit="mm" min={0.001} step={0.01}/><Field label="Main-scale reading" value={msr} onChange={setMsr} unit="mm" min={0} step={0.01}/><Field label="Coincident vernier division" value={coinc} onChange={v=>setCoinc(clamp(Math.round(v),0,100))} min={0} step={1}/><Field label="Zero error" value={zero} onChange={setZero} unit="mm" step={0.01}/></div><div className="precision-panel"><div className="big-number">{fmt(corrected,3)} <span>mm</span></div><div className="formula-line">LC = 1 MSD − 1 VSD = <b>{fmt(lc,4)} mm</b></div><div className="formula-line">Observed = MSR + (coincidence × LC) = <b>{fmt(reading,3)} mm</b></div><div className="formula-line">Corrected = observed − zero error = <b>{fmt(corrected,3)} mm</b></div><div className="mt-4 rounded-xl border border-[#E2D7C3] bg-[#FCFAF2] p-2"><AccurateInstrument2D type="vernier"/></div></div></div><div className="explain-box"><button onClick={()=>onExplain({title:"Vernier Caliper",operation:"Close the jaws, check zero error, gently hold the object between the correct jaws, then read the main scale and the coincident vernier division.",principle:"For a direct vernier, least count = 1 MSD − 1 VSD. The observed reading is MSR + coincidence×LC, followed by the appropriate zero correction.",reading:"Keep the eye normal to the scale to reduce parallax. Use the actual scale relation of the physical instrument being modeled.",limitations:"Real instruments differ in vernier construction and least count; calibration and jaw alignment matter."})}><Gauge size={16}/> How it works</button><div><p>A vernier adds a finer scale to a main scale. For a direct vernier, <b>least count = 1 MSD − 1 VSD</b>. In practice, always state the instrument's actual scale design and account for zero error.</p></div></div></ToolCard>
}

function ScrewTool({onExplain}:{onExplain:(c:ExplanationContent)=>void}){
 const [pitch,setPitch]=useState(1),[divs,setDivs]=useState(100),[main,setMain]=useState(5.5),[circ,setCirc]=useState(42),[zero,setZero]=useState(0); const lc=pitch/divs; const obs=main+circ*lc; const corrected=obs-zero;
 return <ToolCard icon={<Gauge/>} title="Micrometer Screw Gauge" subtitle="Precision thickness/diameter measurement from pitch and circular-scale divisions."><div className="tool-grid two"><div><Field label="Screw pitch" value={pitch} onChange={v=>setPitch(clamp(v,0.01,10))} unit="mm/rev" min={0.01} step={0.01}/><Field label="Circular divisions" value={divs} onChange={v=>setDivs(clamp(Math.round(v),1,500))} min={1} step={1}/><Field label="Main-scale reading" value={main} onChange={setMain} unit="mm" min={0} step={0.01}/><Field label="Circular-scale reading" value={circ} onChange={v=>setCirc(clamp(Math.round(v),0,Math.max(1,divs-1)))} min={0} step={1}/><Field label="Zero error" value={zero} onChange={setZero} unit="mm" step={0.001}/></div><div className="precision-panel"><div className="big-number">{fmt(corrected,4)} <span>mm</span></div><div className="formula-line">Least count = pitch ÷ divisions = <b>{fmt(lc,4)} mm</b></div><div className="formula-line">Observed = MSR + CSR × LC = <b>{fmt(obs,4)} mm</b></div><div className="formula-line">Corrected = observed − zero error = <b>{fmt(corrected,4)} mm</b></div><div className="mt-4 rounded-xl border border-[#E2D7C3] bg-[#FCFAF2] p-2"><AccurateInstrument2D type="screw"/></div></div></div><div className="explain-box"><button onClick={()=>onExplain({title:"Micrometer Screw Gauge",operation:"Clean the anvil and spindle, check zero, place the object between them, and turn the thimble using the ratchet until the correct contact is reached.",principle:"One revolution advances the spindle by the pitch. Least count = pitch/number of circular divisions.",reading:"Observed reading = main-scale reading + circular-scale reading×least count, then apply the correct zero correction.",limitations:"Backlash, excessive force, temperature and zero error affect precision."})}><CircleHelp size={16}/> How it works</button><div><p>One full turn advances the spindle by one <b>pitch</b>. If the circular scale has N equal divisions, the least count is <b>pitch/N</b>. Calibration and zero error determine the final reported value.</p></div></div></ToolCard>
}

function QuickConverter({onExplain}:{onExplain:(c:ExplanationContent)=>void}){
 const [category,setCategory]=useState<'length'|'mass'|'temperature'|'speed'>('length'); const [value,setValue]=useState(1); const [from,setFrom]=useState('m'); const [to,setTo]=useState('cm');
 const maps:any={length:{m:1,cm:0.01,mm:0.001,km:1000,ft:0.3048,in:0.0254},mass:{kg:1,g:0.001,mg:0.000001,lb:0.45359237},speed:{'m/s':1,'km/h':1/3.6,'mph':0.44704},temperature:{C:'C',F:'F',K:'K'}};
 const units=Object.keys(maps[category]); const out=category==='temperature'?tempConvert(value,from,to):value*maps[category][from]/maps[category][to];
 const setCat=(c:any)=>{setCategory(c); const u=Object.keys(maps[c]); setFrom(u[0]); setTo(u[1]||u[0]);};
 return <ToolCard icon={<Calculator/>} title="Quick Converter" subtitle="Fast SI-aware conversions for common lab and classroom quantities."><div className="converter-strip"><div className="segmented">{(['length','mass','temperature','speed'] as const).map(x=><button className={category===x?'selected':''} onClick={()=>setCat(x)} key={x}>{x}</button>)}</div><div className="convert-row"><Field label="Value" value={value} onChange={setValue} step={0.001}/><select value={from} onChange={e=>setFrom(e.target.value)}>{units.map(u=><option key={u}>{u}</option>)}</select><span className="arrow">→</span><select value={to} onChange={e=>setTo(e.target.value)}>{units.map(u=><option key={u}>{u}</option>)}</select><div className="conversion-result">{fmt(out,8)} <small>{to}</small></div></div></div><div className="explain-box"><button onClick={()=>onExplain({title:"Quick Converter",operation:"Select a quantity, enter the value and choose the input and output units.",principle:"Defined SI relationships and standard conversion factors are applied directly.",reading:"The displayed result is rounded only for presentation; calculations use the full floating-point value.",limitations:"Conversion does not improve the accuracy of an experimental measurement that was originally uncertain."})}><CheckCircle2 size={16}/> Accuracy basis</button><div><p>Linear, mass and speed conversions use defined or standard conversion factors. Temperature conversions use the exact Celsius/Kelvin offset and Fahrenheit scale relationship.</p></div></div></ToolCard>
}
function tempConvert(v:number,from:string,to:string){let c=from==='C'?v:from==='F'?(v-32)*5/9:v-273.15;return to==='C'?c:to==='F'?c*9/5+32:c+273.15}
