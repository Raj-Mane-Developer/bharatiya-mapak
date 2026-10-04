import React from 'react';

type Props = { type: string };

const C = {
  maroon: '#5B2333',
  copper: '#B5651D',
  gold: '#C9A227',
  ink: '#2D231E',
  paper: '#FCFAF2',
  line: '#7A6A5F',
  pale: '#EFE8D3',
};

export const AccurateInstrument2D: React.FC<Props> = ({ type }) => {
  const common = { viewBox: '0 0 640 360', className: 'w-full h-auto', role: 'img' as const };
  switch (type) {
    case 'vernier':
      return <svg {...common} aria-label="Technical 2D vernier caliper schematic">
        <rect width="640" height="360" rx="18" fill={C.paper}/>
        <text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>VERNIER CALIPER · TECHNICAL SCHEMATIC</text>
        <line x1="70" y1="230" x2="570" y2="230" stroke={C.ink} strokeWidth="14" strokeLinecap="round"/>
        {Array.from({length:26},(_,i)=><line key={i} x1={80+i*19} y1="217" x2={80+i*19} y2={i%5===0?190:202} stroke={C.ink} strokeWidth="2"/>)}
        {Array.from({length:6},(_,i)=><text key={i} x={77+i*95} y="250" fontSize="12" fill={C.line}>{i*5} cm</text>)}
        <rect x="240" y="178" width="180" height="52" rx="4" fill={C.pale} stroke={C.maroon} strokeWidth="3"/>
        {Array.from({length:11},(_,i)=><line key={i} x1={250+i*16} y1="178" x2={250+i*16} y2={i%5===0?151:162} stroke={C.copper} strokeWidth="2"/>)}
        <path d="M235 230 V112 H270 V230" fill="none" stroke={C.maroon} strokeWidth="8"/>
        <path d="M420 230 V112 H455 V230" fill="none" stroke={C.maroon} strokeWidth="8"/>
        <path d="M235 112 H190 V150" fill="none" stroke={C.maroon} strokeWidth="8"/>
        <path d="M455 112 H500 V150" fill="none" stroke={C.maroon} strokeWidth="8"/>
        <path d="M245 230 V290" stroke={C.maroon} strokeWidth="6"/>
        <path d="M255 230 V300" stroke={C.maroon} strokeWidth="4"/>
        <text x="92" y="322" fontSize="13" fill={C.line}>Main scale</text>
        <text x="280" y="145" fontSize="13" fill={C.copper}>Vernier scale</text>
        <text x="155" y="100" fontSize="13" fill={C.maroon}>Outside jaws</text>
        <text x="458" y="100" fontSize="13" fill={C.maroon}>Inside jaws</text>
        <text x="265" y="315" fontSize="13" fill={C.maroon}>Depth rod</text>
      </svg>;
    case 'screw':
      return <svg {...common} aria-label="Technical 2D micrometer screw gauge schematic">
        <rect width="640" height="360" rx="18" fill={C.paper}/>
        <text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>MICROMETER SCREW GAUGE · TECHNICAL SCHEMATIC</text>
        <path d="M95 255 H500 Q525 255 525 230 V130 Q525 105 500 105 H95 Q70 105 70 130 V230 Q70 255 95 255Z" fill={C.pale} stroke={C.maroon} strokeWidth="4"/>
        <path d="M110 145 H330 V215 H110Z" fill={C.paper} stroke={C.copper} strokeWidth="3"/>
        <line x1="330" y1="180" x2="405" y2="180" stroke={C.ink} strokeWidth="7"/>
        <line x1="405" y1="125" x2="405" y2="235" stroke={C.maroon} strokeWidth="10"/>
        <path d="M425 100 Q545 100 565 180 Q545 260 425 260" fill={C.pale} stroke={C.maroon} strokeWidth="4"/>
        {Array.from({length:15},(_,i)=><line key={i} x1={435+i*8} y1={108+i%2*5} x2={435+i*8} y2={252-i%2*5} stroke={C.copper} strokeWidth="2" opacity=".75"/>)}
        <path d="M330 165 H405 M330 195 H405" stroke={C.gold} strokeWidth="2" strokeDasharray="5 4"/>
        <text x="155" y="145" fontSize="13" fill={C.maroon}>Anvil</text>
        <text x="350" y="150" fontSize="13" fill={C.maroon}>Spindle</text>
        <text x="465" y="90" fontSize="13" fill={C.maroon}>Thimble + circular scale</text>
        <text x="80" y="292" fontSize="13" fill={C.line}>Sleeve / main scale</text>
        <text x="300" y="315" fontSize="13" fill={C.line}>Object sits between anvil and spindle</text>
      </svg>;
    case 'ghatika':
      return <svg {...common} aria-label="2D educational schematic of a Ghatika water clock">
        <rect width="640" height="360" rx="18" fill={C.paper}/>
        <text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>GHATIKA YANTRA · WATER CLOCK</text>
        <path d="M170 120 Q320 92 470 120 L440 280 Q320 330 200 280 Z" fill="#E8D6B2" stroke={C.maroon} strokeWidth="4"/>
        <ellipse cx="320" cy="120" rx="150" ry="28" fill="#F7F3E8" stroke={C.maroon} strokeWidth="4"/>
        <path d="M250 120 Q320 100 390 120 L375 250 Q320 278 265 250 Z" fill="#DDEFF2" stroke={C.copper} strokeWidth="3"/>
        <ellipse cx="320" cy="120" rx="70" ry="14" fill="#EAF8FA" stroke={C.copper} strokeWidth="2"/>
        <circle cx="320" cy="245" r="5" fill={C.maroon}/>
        <path d="M320 245 L320 260" stroke={C.maroon} strokeWidth="3"/>
        <path d="M320 245 C300 235 285 225 275 210" stroke={C.gold} strokeWidth="2" fill="none" strokeDasharray="5 5"/>
        <text x="345" y="155" fontSize="13" fill={C.maroon}>Water inlet</text>
        <text x="345" y="245" fontSize="13" fill={C.maroon}>Small orifice</text>
        <text x="70" y="315" fontSize="13" fill={C.line}>Educational schematic — historical bowl geometry and calibration varied by tradition</text>
      </svg>;
    case 'shanku':
      return <svg {...common} aria-label="2D educational schematic of a Shanku gnomon">
        <rect width="640" height="360" rx="18" fill={C.paper}/>
        <text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>SHANKU YANTRA · GNOMON / SUNDIAL</text>
        <ellipse cx="320" cy="245" rx="225" ry="65" fill={C.pale} stroke={C.maroon} strokeWidth="3"/>
        <ellipse cx="320" cy="245" rx="170" ry="47" fill="none" stroke={C.gold} strokeWidth="2" strokeDasharray="8 5"/>
        <line x1="320" y1="245" x2="320" y2="110" stroke={C.maroon} strokeWidth="12"/>
        <path d="M310 112 L320 85 L330 112Z" fill={C.copper}/>
        <line x1="320" y1="245" x2="170" y2="275" stroke={C.ink} strokeWidth="5" opacity=".65"/>
        <line x1="320" y1="245" x2="470" y2="275" stroke={C.ink} strokeWidth="2" strokeDasharray="7 6" opacity=".5"/>
        <path d="M430 245 A110 45 0 0 0 205 245" fill="none" stroke={C.gold} strokeWidth="2"/>
        <text x="337" y="145" fontSize="14" fill={C.maroon}>Gnomon</text>
        <text x="125" y="298" fontSize="13" fill={C.line}>Shadow direction and length vary with solar altitude</text>
        <text x="238" y="340" fontSize="12" fill={C.line}>Educational schematic — historical dimensions varied by tradition</text>
      </svg>;
    case 'tarazu':
      return <svg {...common} aria-label="2D beam balance schematic">
        <rect width="640" height="360" rx="18" fill={C.paper}/>
        <text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>TARAZU / TULA · TWO-PAN BALANCE</text>
        <path d="M320 95 L275 270 H365 Z" fill={C.pale} stroke={C.maroon} strokeWidth="4"/>
        <circle cx="320" cy="90" r="11" fill={C.gold} stroke={C.maroon} strokeWidth="3"/>
        <line x1="125" y1="90" x2="515" y2="90" stroke={C.maroon} strokeWidth="12" strokeLinecap="round"/>
        <line x1="140" y1="95" x2="105" y2="195" stroke={C.copper} strokeWidth="3"/><line x1="140" y1="95" x2="175" y2="195" stroke={C.copper} strokeWidth="3"/>
        <path d="M90 195 Q140 235 190 195" fill={C.gold} stroke={C.maroon} strokeWidth="3"/>
        <line x1="500" y1="95" x2="465" y2="195" stroke={C.copper} strokeWidth="3"/><line x1="500" y1="95" x2="535" y2="195" stroke={C.copper} strokeWidth="3"/>
        <path d="M450 195 Q500 235 550 195" fill={C.gold} stroke={C.maroon} strokeWidth="3"/>
        <line x1="320" y1="65" x2="320" y2="115" stroke={C.ink} strokeWidth="3"/>
        <text x="105" y="260" fontSize="13" fill={C.maroon}>Unknown mass</text>
        <text x="445" y="260" fontSize="13" fill={C.maroon}>Standard masses</text>
        <text x="230" y="315" fontSize="13" fill={C.line}>At balance: clockwise and counter-clockwise moments are equal</text>
      </svg>;
    case 'dhanusha':
      return <svg {...common} aria-label="2D measuring staff schematic">
        <rect width="640" height="360" rx="18" fill={C.paper}/>
        <text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>MANA DANDA · MEASURING STAFF</text>
        <rect x="85" y="145" width="470" height="34" rx="4" fill={C.pale} stroke={C.maroon} strokeWidth="3"/>
        {Array.from({length:49},(_,i)=><line key={i} x1={95+i*9.4} y1="145" x2={95+i*9.4} y2={i%4===0?125:135} stroke={C.copper} strokeWidth={i%4===0?2:1}/>) }
        <line x1="85" y1="205" x2="555" y2="205" stroke={C.gold} strokeWidth="2"/>
        <text x="270" y="225" fontSize="13" fill={C.line}>Calibrated length reference; unit relationships depended on historical standard</text>
        <text x="105" y="120" fontSize="13" fill={C.maroon}>Graduated marks</text>
      </svg>;
    case 'rajju':
      return <svg {...common} aria-label="2D survey rope 3-4-5 schematic">
        <rect width="640" height="360" rx="18" fill={C.paper}/>
        <text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>RAJJU · SURVEY ROPE / RIGHT-ANGLE LAYOUT</text>
        <path d="M120 270 L120 135 L390 270 Z" fill="none" stroke={C.maroon} strokeWidth="7" strokeLinecap="round"/>
        <rect x="120" y="250" width="20" height="20" fill="none" stroke={C.gold} strokeWidth="3"/>
        <text x="235" y="292" fontSize="14" fill={C.copper}>4 units</text>
        <text x="82" y="205" fontSize="14" fill={C.copper} transform="rotate(-90 82 205)">3 units</text>
        <text x="245" y="185" fontSize="14" fill={C.copper} transform="rotate(25 245 185)">5 units</text>
        <text x="180" y="330" fontSize="13" fill={C.line}>A 3–4–5 layout creates a right angle when the rope is held taut</text>
      </svg>;
    case 'nalika':
      return <svg {...common} aria-label="2D sighting tube schematic">
        <rect width="640" height="360" rx="18" fill={C.paper}/>
        <text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>NALIKA · SIGHTING TUBE CONCEPT</text>
        <line x1="130" y1="220" x2="500" y2="105" stroke={C.maroon} strokeWidth="28" strokeLinecap="round"/>
        <ellipse cx="130" cy="220" rx="20" ry="14" fill={C.pale} stroke={C.maroon} strokeWidth="4"/>
        <ellipse cx="500" cy="105" rx="20" ry="14" fill={C.pale} stroke={C.maroon} strokeWidth="4"/>
        <line x1="500" y1="105" x2="570" y2="82" stroke={C.gold} strokeWidth="2" strokeDasharray="6 5"/>
        <line x1="130" y1="220" x2="570" y2="220" stroke={C.line} strokeWidth="2" strokeDasharray="7 6"/>
        <path d="M185 220 A55 55 0 0 0 238 204" fill="none" stroke={C.copper} strokeWidth="3"/>
        <text x="188" y="210" fontSize="13" fill={C.copper}>elevation angle</text>
        <text x="110" y="275" fontSize="13" fill={C.line}>Sight along the tube; read angle from the instrument's scale or reference</text>
        <text x="95" y="315" fontSize="12" fill={C.line}>Historical forms varied — this is a functional concept diagram, not a reconstruction</text>
      </svg>;
    case 'kudava':
      return <svg {...common} aria-label="2D standard volume vessel schematic">
        <rect width="640" height="360" rx="18" fill={C.paper}/>
        <text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>KUDAVA / PRASTHA · STANDARD VOLUME VESSELS</text>
        <path d="M110 230 L125 130 H215 L230 230Z" fill={C.pale} stroke={C.maroon} strokeWidth="4"/>
        <path d="M285 230 L300 105 H430 L445 230Z" fill={C.pale} stroke={C.maroon} strokeWidth="4"/>
        <ellipse cx="170" cy="130" rx="45" ry="10" fill={C.paper} stroke={C.copper} strokeWidth="3"/>
        <ellipse cx="365" cy="105" rx="65" ry="12" fill={C.paper} stroke={C.copper} strokeWidth="3"/>
        <path d="M170 220 V145 M365 220 V120" stroke={C.gold} strokeWidth="5"/>
        <text x="150" y="260" fontSize="14" fill={C.maroon}>Kudava</text>
        <text x="350" y="260" fontSize="14" fill={C.maroon}>Prastha</text>
        <text x="120" y="305" fontSize="13" fill={C.line}>Textual ratios such as 4 Kudavas = 1 Prastha occur in classical metrology; capacities varied by tradition.</text>
      </svg>;
    case 'chakra':
      return <svg {...common} aria-label="2D graduated circular angle instrument schematic">
        <rect width="640" height="360" rx="18" fill={C.paper}/>
        <text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>CHAKRA YANTRA · GRADUATED ANGLE CIRCLE</text>
        <circle cx="320" cy="200" r="105" fill={C.pale} stroke={C.maroon} strokeWidth="4"/>
        <circle cx="320" cy="200" r="12" fill={C.gold} stroke={C.maroon} strokeWidth="3"/>
        {Array.from({length:36},(_,i)=>{const a=i*10*Math.PI/180; const x1=320+94*Math.cos(a), y1=200+94*Math.sin(a), x2=320+105*Math.cos(a), y2=200+105*Math.sin(a); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.copper} strokeWidth={i%3===0?2:1}/>})}
        <line x1="320" y1="200" x2="405" y2="125" stroke={C.maroon} strokeWidth="5"/>
        <text x="440" y="120" fontSize="13" fill={C.maroon}>Sighting arm</text>
        <text x="235" y="335" fontSize="13" fill={C.line}>Angle is read from a graduated circle; exact historical construction varied.</text>
      </svg>;
    case 'yasti':
      return <svg {...common} aria-label="2D cross-staff schematic">
        <rect width="640" height="360" rx="18" fill={C.paper}/>
        <text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>YASTI · CROSS-STAFF / SIGHTING ROD</text>
        <line x1="150" y1="90" x2="150" y2="285" stroke={C.maroon} strokeWidth="10"/>
        <rect x="110" y="150" width="80" height="14" rx="5" fill={C.gold} stroke={C.maroon} strokeWidth="3"/>
        <line x1="150" y1="157" x2="470" y2="110" stroke={C.copper} strokeWidth="3" strokeDasharray="8 6"/>
        <line x1="150" y1="157" x2="470" y2="220" stroke={C.copper} strokeWidth="3" strokeDasharray="8 6"/>
        <rect x="470" y="90" width="30" height="140" fill={C.pale} stroke={C.maroon} strokeWidth="4"/>
        <text x="98" y="310" fontSize="13" fill={C.maroon}>Adjust cross-piece</text>
        <text x="445" y="255" fontSize="13" fill={C.maroon}>Target</text>
        <text x="175" y="335" fontSize="13" fill={C.line}>Use similar triangles to relate staff geometry to the target's height or angle.</text>
      </svg>;
    case 'samrat':
      return <svg {...common} aria-label="2D schematic of Brihat Samrat Yantra">
        <rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>BRIHAT SAMRAT YANTRA · EQUINOCTIAL SUNDIAL</text>
        <path d="M315 285 L315 78 L360 285 Z" fill={C.pale} stroke={C.maroon} strokeWidth="5"/>
        <path d="M95 285 Q210 175 315 285" fill="none" stroke={C.gold} strokeWidth="7"/><path d="M315 285 Q420 175 545 285" fill="none" stroke={C.gold} strokeWidth="7"/>
        <line x1="315" y1="78" x2="510" y2="230" stroke={C.copper} strokeWidth="4"/><circle cx="510" cy="230" r="6" fill={C.maroon}/>
        <text x="360" y="100" fontSize="13" fill={C.maroon}>gnomon / polar edge</text><text x="205" y="325" fontSize="13" fill={C.line}>Shadow position is read against graduated quadrants</text>
      </svg>;
    case 'ram':
      return <svg {...common} aria-label="2D schematic of Ram Yantra">
        <rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>RAM YANTRA · ALTITUDE + AZIMUTH</text>
        <ellipse cx="320" cy="230" rx="185" ry="72" fill={C.pale} stroke={C.maroon} strokeWidth="4"/><line x1="320" y1="155" x2="320" y2="305" stroke={C.maroon} strokeWidth="10"/>
        {Array.from({length:13},(_,i)=>{const x=145+i*29; return <line key={i} x1={x} y1="225" x2={x} y2={i%2?205:195} stroke={C.copper} strokeWidth="2"/>})}
        <line x1="320" y1="220" x2="475" y2="155" stroke={C.gold} strokeWidth="4"/><text x="455" y="145" fontSize="13" fill={C.maroon}>target</text>
        <text x="245" y="335" fontSize="13" fill={C.line}>Central pillar + surrounding graduations define altitude and azimuth</text>
      </svg>;
    case 'jaiprakash':
      return <svg {...common} aria-label="2D schematic of Jai Prakash Yantra">
        <rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>JAI PRAKASH YANTRA · HEMISPHERICAL SKY DIAL</text>
        <path d="M120 210 Q320 360 520 210" fill={C.pale} stroke={C.maroon} strokeWidth="4"/><path d="M120 210 Q320 110 520 210" fill="none" stroke={C.gold} strokeWidth="3"/>
        {Array.from({length:9},(_,i)=><path key={i} d={`M${150+i*42} 205 Q320 ${150+i*3} ${490-i*42} 205`} fill="none" stroke={C.copper} strokeWidth="1.5" opacity=".7"/>)}
        <line x1="320" y1="210" x2="420" y2="150" stroke={C.maroon} strokeWidth="4"/><circle cx="320" cy="210" r="6" fill={C.gold}/>
        <text x="205" y="300" fontSize="13" fill={C.line}>Curved graduated surface maps angular sky coordinates</text>
      </svg>;
    case 'digamsa':
      return <svg {...common} aria-label="2D schematic of Digamsa Yantra">
        <rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>DIGAMSA YANTRA · HORIZONTAL AZIMUTH</text>
        <circle cx="320" cy="205" r="105" fill={C.pale} stroke={C.maroon} strokeWidth="4"/><circle cx="320" cy="205" r="65" fill="none" stroke={C.gold} strokeWidth="3"/>
        {Array.from({length:24},(_,i)=>{const a=i*Math.PI/12; const x1=320+95*Math.cos(a),y1=205+95*Math.sin(a),x2=320+105*Math.cos(a),y2=205+105*Math.sin(a); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.copper} strokeWidth="2"/>})}
        <line x1="320" y1="205" x2="455" y2="140" stroke={C.maroon} strokeWidth="5"/><circle cx="320" cy="205" r="9" fill={C.gold}/><text x="460" y="137" fontSize="13" fill={C.maroon}>Sun direction</text>
      </svg>;
    case 'nadivalaya':
      return <svg {...common} aria-label="2D schematic of Nadivalaya Yantra">
        <rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>NADIVALAYA YANTRA · EQUINOCTIAL DIAL</text>
        <circle cx="205" cy="205" r="95" fill={C.pale} stroke={C.maroon} strokeWidth="4"/><circle cx="435" cy="205" r="95" fill={C.pale} stroke={C.maroon} strokeWidth="4"/>
        <line x1="110" y1="205" x2="300" y2="205" stroke={C.gold} strokeWidth="3"/><line x1="340" y1="205" x2="530" y2="205" stroke={C.gold} strokeWidth="3"/>
        <text x="160" y="325" fontSize="13" fill={C.line}>north-facing plate</text><text x="395" y="325" fontSize="13" fill={C.line}>south-facing plate</text>
      </svg>;
    case 'kapala':
      return <svg {...common} aria-label="2D schematic of Kapala Yantra">
        <rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>KAPALA YANTRA · HEMISPHERICAL DIAL</text>
        <path d="M120 145 Q320 330 520 145" fill={C.pale} stroke={C.maroon} strokeWidth="4"/><path d="M145 150 Q320 270 495 150" fill="none" stroke={C.gold} strokeWidth="3"/>
        <line x1="320" y1="65" x2="320" y2="230" stroke={C.copper} strokeWidth="4"/><circle cx="320" cy="230" r="7" fill={C.maroon}/>
        <text x="205" y="315" fontSize="13" fill={C.line}>Hemispherical geometry provides a curved angular reference</text>
      </svg>;
    case 'rashivalaya':
      return <svg {...common} aria-label="2D schematic of Rashivalaya Yantra">
        <rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>RASHIVALAYA YANTRA · ZODIACAL COORDINATES</text>
        {Array.from({length:12},(_,i)=>{const a=i*Math.PI/6-Math.PI/2; const cx=320+125*Math.cos(a),cy=200+125*Math.sin(a); return <g key={i}><circle cx={cx} cy={cy} r="25" fill={C.pale} stroke={C.maroon} strokeWidth="2"/><text x={cx-5} y={cy+5} fontSize="11" fill={C.copper}>{i+1}</text></g>})}
        <circle cx="320" cy="200" r="55" fill="none" stroke={C.gold} strokeWidth="4"/><text x="205" y="335" fontSize="13" fill={C.line}>Multiple aligned instruments correspond to the ecliptic/zodiacal framework</text>
      </svg>;
    case 'krantivritta':
      return <svg {...common} aria-label="2D schematic of Krantivritta Yantra">
        <rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>KRANTIVRITTA YANTRA · ECLIPTIC CIRCLE</text>
        <circle cx="320" cy="205" r="105" fill={C.pale} stroke={C.maroon} strokeWidth="4"/><ellipse cx="320" cy="205" rx="105" ry="48" fill="none" stroke={C.gold} strokeWidth="4" transform="rotate(-18 320 205)"/>
        <line x1="320" y1="205" x2="430" y2="165" stroke={C.copper} strokeWidth="4"/><text x="440" y="160" fontSize="13" fill={C.maroon}>ecliptic reference</text>
      </svg>;
    case 'sasthamsa':
      return <svg {...common} aria-label="2D schematic of Sasthamsa Yantra">
        <rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>SASTHAMSА YANTRA · MERIDIAN ANGLE</text>
        <path d="M145 275 Q320 80 495 275" fill="none" stroke={C.maroon} strokeWidth="8"/><path d="M165 275 Q320 105 475 275" fill="none" stroke={C.gold} strokeWidth="3"/>
        {Array.from({length:13},(_,i)=>{const x=165+i*26; return <line key={i} x1={x} y1={270-i*4} x2={x+8} y2={258-i*4} stroke={C.copper} strokeWidth="2"/>})}
        <line x1="320" y1="205" x2="455" y2="145" stroke={C.copper} strokeWidth="4"/><text x="190" y="325" fontSize="13" fill={C.line}>Graduated meridian arc used during transit observations</text>
      </svg>;
    case 'unnathamsa':
      return <svg {...common} aria-label="2D schematic of Unnathamsa Yantra">
        <rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>UNNATHAMSA YANTRA · ALTITUDE ARC</text>
        <path d="M150 275 A170 170 0 0 1 490 275" fill="none" stroke={C.maroon} strokeWidth="8"/><path d="M170 275 A150 150 0 0 1 470 275" fill="none" stroke={C.gold} strokeWidth="3"/>
        {Array.from({length:19},(_,i)=>{const a=Math.PI-i*Math.PI/18; const x1=320+150*Math.cos(a),y1=275-150*Math.sin(a),x2=320+170*Math.cos(a),y2=275-170*Math.sin(a); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.copper} strokeWidth="2"/>})}
        <line x1="320" y1="275" x2="450" y2="175" stroke={C.maroon} strokeWidth="4"/><text x="455" y="170" fontSize="13" fill={C.maroon}>sight line</text>
      </svg>;
    case 'dakshinottara':
      return <svg {...common} aria-label="2D schematic of Dakshinottara Bhitti Yantra">
        <rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>DAKSHINOTTARA BHITTI · MERIDIAN WALL</text>
        <rect x="210" y="80" width="55" height="210" fill={C.pale} stroke={C.maroon} strokeWidth="4"/><path d="M265 185 A110 110 0 0 1 485 185" fill="none" stroke={C.gold} strokeWidth="6"/>
        {Array.from({length:11},(_,i)=><line key={i} x1={275+i*19} y1={185-i*3} x2={285+i*19} y2={175-i*3} stroke={C.copper} strokeWidth="2"/>)}
        <line x1="240" y1="185" x2="465" y2="125" stroke={C.copper} strokeWidth="4"/><text x="90" y="325" fontSize="13" fill={C.line}>North–south wall provides a meridian reference for solar altitude</text>
      </svg>;
    case 'yantraraj':
      return <svg {...common} aria-label="2D schematic of Yantra Raj astrolabe-type instrument">
        <rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>YANTRA RAJ · ASTROLABE-TYPE INSTRUMENT</text>
        <circle cx="320" cy="200" r="105" fill={C.pale} stroke={C.maroon} strokeWidth="5"/><circle cx="320" cy="200" r="72" fill="none" stroke={C.gold} strokeWidth="3"/><circle cx="320" cy="200" r="10" fill={C.maroon}/>
        <line x1="235" y1="115" x2="405" y2="285" stroke={C.copper} strokeWidth="5"/><line x1="405" y1="115" x2="235" y2="285" stroke={C.copper} strokeWidth="2" opacity=".6"/>
        {Array.from({length:24},(_,i)=>{const a=i*Math.PI/12; return <line key={i} x1={320+92*Math.cos(a)} y1={200+92*Math.sin(a)} x2={320+105*Math.cos(a)} y2={200+105*Math.sin(a)} stroke={C.copper} strokeWidth="2"/>})}
        <text x="200" y="335" fontSize="13" fill={C.line}>Graduated rings + sighting geometry support celestial-angle calculations</text>
      </svg>;
    case 'modern-prism':
      return <svg {...common} aria-label="2D prism spectrometer schematic"><rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>PRISM SPECTROMETER · RAY PATH</text><polygon points="320,75 205,270 435,270" fill={C.pale} stroke={C.maroon} strokeWidth="4"/><line x1="55" y1="205" x2="230" y2="205" stroke={C.copper} strokeWidth="4"/><line x1="230" y1="205" x2="320" y2="75" stroke={C.gold} strokeWidth="4"/><line x1="320" y1="75" x2="470" y2="220" stroke={C.gold} strokeWidth="4"/><text x="55" y="190" fontSize="13" fill={C.maroon}>incident</text><text x="455" y="235" fontSize="13" fill={C.maroon}>emergent</text></svg>;
    case 'modern-mirror':
      return <svg {...common} aria-label="2D mirror ray diagram"><rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>MIRROR · REFLECTION / IMAGE</text><path d="M430 90 Q465 180 430 270" fill="none" stroke={C.maroon} strokeWidth="12"/><line x1="95" y1="210" x2="430" y2="210" stroke={C.line} strokeDasharray="8 6" strokeWidth="2"/><line x1="150" y1="130" x2="430" y2="210" stroke={C.copper} strokeWidth="4"/><line x1="430" y1="210" x2="540" y2="125" stroke={C.gold} strokeWidth="4"/><line x1="430" y1="170" x2="430" y2="250" stroke={C.line} strokeDasharray="5 5"/><text x="445" y="100" fontSize="13" fill={C.maroon}>reflecting surface</text></svg>;
    case 'modern-balance':
      return <svg {...common} aria-label="2D digital balance schematic"><rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>DIGITAL BALANCE · LOAD CELL</text><rect x="160" y="120" width="320" height="150" rx="18" fill={C.pale} stroke={C.maroon} strokeWidth="4"/><rect x="255" y="145" width="130" height="45" rx="6" fill="#fff" stroke={C.gold} strokeWidth="3"/><text x="280" y="175" fontSize="20" fontWeight="700" fill={C.maroon}>12.50 g</text><path d="M220 120 V90 H420 V120" fill="none" stroke={C.copper} strokeWidth="6"/><line x1="320" y1="90" x2="320" y2="65" stroke={C.maroon} strokeWidth="4"/><circle cx="320" cy="60" r="8" fill={C.gold}/><text x="235" y="315" fontSize="13" fill={C.line}>Load cell converts force into a calibrated mass display</text></svg>;
    case 'modern-thermometer':
      return <svg {...common} aria-label="2D digital thermometer schematic"><rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>DIGITAL THERMOMETER · SENSOR</text><rect x="275" y="80" width="90" height="190" rx="35" fill={C.pale} stroke={C.maroon} strokeWidth="4"/><rect x="292" y="105" width="56" height="50" rx="8" fill="#fff" stroke={C.gold} strokeWidth="3"/><text x="300" y="137" fontSize="17" fill={C.maroon}>36.7°C</text><circle cx="320" cy="245" r="28" fill={C.copper}/><line x1="320" y1="220" x2="320" y2="155" stroke={C.copper} strokeWidth="8"/><text x="215" y="315" fontSize="13" fill={C.line}>Temperature-sensitive sensor + calibrated electronics</text></svg>;
    case 'modern-theodolite':
      return <svg {...common} aria-label="2D theodolite schematic"><rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>THEODOLITE · HORIZONTAL + VERTICAL ANGLES</text><circle cx="320" cy="170" r="70" fill={C.pale} stroke={C.maroon} strokeWidth="5"/><rect x="260" y="105" width="120" height="40" rx="8" fill={C.gold} stroke={C.maroon} strokeWidth="3"/><line x1="380" y1="125" x2="520" y2="95" stroke={C.copper} strokeWidth="6"/><line x1="320" y1="240" x2="320" y2="300" stroke={C.maroon} strokeWidth="6"/><path d="M320 300 L250 325 M320 300 L390 325 M320 300 L320 330" stroke={C.maroon} strokeWidth="4"/><text x="190" y="345" fontSize="13" fill={C.line}>Level, centre and sight targets before reading the circles</text></svg>;
    case 'modern-stopwatch':
      return <svg {...common} aria-label="2D stopwatch schematic"><rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>STOPWATCH · ELAPSED TIME</text><circle cx="320" cy="190" r="105" fill={C.pale} stroke={C.maroon} strokeWidth="5"/><circle cx="320" cy="190" r="8" fill={C.gold}/><line x1="320" y1="190" x2="320" y2="115" stroke={C.maroon} strokeWidth="5"/><line x1="320" y1="190" x2="385" y2="220" stroke={C.copper} strokeWidth="4"/><rect x="305" y="60" width="30" height="25" rx="5" fill={C.gold}/><text x="235" y="335" fontSize="13" fill={C.line}>Elapsed time T; frequency f = 1/T for periodic motion</text></svg>;
    case 'modern-laser':
      return <svg {...common} aria-label="2D laser distance meter schematic"><rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>LASER DISTANCE METER · TIME / PHASE</text><rect x="95" y="150" width="125" height="80" rx="12" fill={C.pale} stroke={C.maroon} strokeWidth="4"/><circle cx="195" cy="190" r="10" fill={C.copper}/><line x1="205" y1="190" x2="520" y2="190" stroke={C.gold} strokeWidth="4"/><rect x="515" y="105" width="18" height="170" fill={C.maroon}/><text x="260" y="170" fontSize="13" fill={C.maroon}>light path</text><text x="220" y="320" fontSize="13" fill={C.line}>Time-of-flight systems use d ≈ ct/2</text></svg>;
    case 'modern-cylinder':
      return <svg {...common} aria-label="2D graduated cylinder schematic"><rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>GRADUATED CYLINDER · VOLUME</text><path d="M245 75 H395 V270 Q320 310 245 270Z" fill={C.pale} stroke={C.maroon} strokeWidth="4"/><path d="M255 195 H385 V270 Q320 305 255 270Z" fill="#D9E8EE" stroke={C.copper} strokeWidth="2"/><line x1="395" y1="100" x2="430" y2="100" stroke={C.copper} strokeWidth="2"/><line x1="395" y1="140" x2="425" y2="140" stroke={C.copper} strokeWidth="2"/><line x1="395" y1="180" x2="430" y2="180" stroke={C.copper} strokeWidth="2"/><text x="170" y="325" fontSize="13" fill={C.line}>Read the meniscus at eye level against the calibrated scale</text></svg>;
    case 'modern-spring':
      return <svg {...common} aria-label="2D spring balance schematic"><rect width="640" height="360" rx="18" fill={C.paper}/><text x="28" y="34" fontSize="18" fontWeight="700" fill={C.maroon}>SPRING BALANCE · HOOKE'S LAW</text><rect x="260" y="70" width="120" height="210" rx="12" fill={C.pale} stroke={C.maroon} strokeWidth="4"/><path d="M320 100 q-35 15 0 30 q35 15 0 30 q-35 15 0 30 q35 15 0 30" fill="none" stroke={C.copper} strokeWidth="5"/><line x1="320" y1="220" x2="320" y2="295" stroke={C.maroon} strokeWidth="4"/><path d="M305 295 Q320 315 335 295" fill="none" stroke={C.gold} strokeWidth="5"/><text x="210" y="335" fontSize="13" fill={C.line}>Within the elastic range, F = kx</text></svg>;
    default:
      return <svg {...common}><rect width="640" height="360" rx="18" fill={C.paper}/><text x="30" y="40" fill={C.maroon}>Technical 2D schematic</text></svg>;
  }
};
