import React from 'react';

interface InstrumentSvgProps {
  type: 'ghatika' | 'shanku' | 'tarazu' | 'dhanusha' | 'rajju' | 'nalika' | 'kudava' | 'chakra' | 'yasti';
  className?: string;
}

export const InstrumentSvg: React.FC<InstrumentSvgProps> = ({ type, className = "w-full h-48" }) => {
  switch (type) {
    case 'ghatika':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ghatika Yantra diagram">
          <rect width="240" height="180" rx="8" fill="#F4EEDB" />
          {/* Base Stand & Outer Bowl */}
          <ellipse cx="120" cy="155" rx="60" ry="10" fill="#E2D7C3" />
          <path d="M40 90 Q40 150 120 150 Q200 150 200 90 Z" fill="#EFE8D3" stroke="#B5651D" strokeWidth="2.5" />
          {/* Outer Bowl Rim */}
          <ellipse cx="120" cy="90" rx="80" ry="18" fill="#FCFAF2" stroke="#B5651D" strokeWidth="2" />
          
          {/* Water level in outer bowl */}
          <ellipse cx="120" cy="110" rx="68" ry="14" fill="#C9D6DF" fillOpacity="0.4" stroke="#7BA0BA" strokeWidth="1" strokeDasharray="3 3" />
          
          {/* Floating Copper Bowl (Kapala) */}
          <path d="M85 96 Q85 130 120 130 Q155 130 155 96 Z" fill="#D98236" fillOpacity="0.85" stroke="#8C3F0D" strokeWidth="2.5" />
          <ellipse cx="120" cy="96" rx="35" ry="9" fill="#F4A261" stroke="#8C3F0D" strokeWidth="2" />
          
          {/* Water dripping through micro-pinhole */}
          <circle cx="120" cy="130" r="2.5" fill="#5B2333" />
          <path d="M120 122 L120 128" stroke="#5B2333" strokeWidth="1.5" strokeDasharray="1 1" />
          <circle cx="120" cy="118" r="1.5" fill="#4682B4" />
          
          {/* Annotation lines & labels */}
          <line x1="155" y1="96" x2="190" y2="70" stroke="#5B2333" strokeWidth="1.2" />
          <circle cx="190" cy="70" r="2" fill="#5B2333" />
          <text x="194" y="66" fill="#5B2333" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Floating Cup</text>
          <text x="194" y="77" fill="#6B5B52" fontSize="8" fontFamily="sans-serif">(Kapala / Ghatika)</text>

          <line x1="120" y1="130" x2="60" y2="155" stroke="#B5651D" strokeWidth="1.2" />
          <circle cx="60" cy="155" r="2" fill="#B5651D" />
          <text x="58" y="167" textAnchor="end" fill="#B5651D" fontSize="8.5" fontWeight="bold" fontFamily="sans-serif">Micro-hole (Chhidra)</text>

          {/* Time indicator badge */}
          <rect x="75" y="14" width="90" height="22" rx="11" fill="#5B2333" />
          <text x="120" y="29" textAnchor="middle" fill="#FCFAF2" fontSize="10" fontWeight="bold" fontFamily="sans-serif">1 Cycle = 24 Mins</text>
        </svg>
      );

    case 'shanku':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Shanku Yantra diagram">
          <rect width="240" height="180" rx="8" fill="#F4EEDB" />
          
          {/* Ground Circular Platform with concentric rings */}
          <ellipse cx="120" cy="120" rx="90" ry="38" fill="#FCFAF2" stroke="#E2D7C3" strokeWidth="2" />
          <ellipse cx="120" cy="120" rx="65" ry="27" fill="none" stroke="#C9A227" strokeWidth="1.5" strokeDasharray="4 2" />
          <ellipse cx="120" cy="120" rx="40" ry="16" fill="none" stroke="#E2D7C3" strokeWidth="1" />

          {/* Cardinal Directions Axis */}
          <line x1="30" y1="120" x2="210" y2="120" stroke="#B5651D" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="120" y1="82" x2="120" y2="158" stroke="#B5651D" strokeWidth="1.5" strokeDasharray="3 3" />
          
          <text x="215" y="123" fill="#B5651D" fontSize="9" fontWeight="bold">East</text>
          <text x="15" y="123" fill="#B5651D" fontSize="9" fontWeight="bold">West</text>
          <text x="120" y="78" textAnchor="middle" fill="#5B2333" fontSize="9" fontWeight="bold">North</text>
          <text x="120" y="172" textAnchor="middle" fill="#5B2333" fontSize="9" fontWeight="bold">South</text>

          {/* Casted Shadow on ground */}
          <polygon points="120,120 72,132 75,134 120,120" fill="#3D2B1F" fillOpacity="0.45" />

          {/* Sun Rays Angle Indicator */}
          <circle cx="195" cy="35" r="14" fill="#C9A227" fillOpacity="0.3" />
          <circle cx="195" cy="35" r="8" fill="#C9A227" />
          <line x1="185" y1="42" x2="120" y2="60" stroke="#C9A227" strokeWidth="1.5" strokeDasharray="2 2" />

          {/* Vertical Gnomon Rod (Shanku) - exactly 12 angulas */}
          <rect x="117.5" y="55" width="5" height="65" rx="1.5" fill="#8C3F0D" stroke="#5B2333" strokeWidth="1.5" />
          <polygon points="120,48 116,56 124,56" fill="#B5651D" />

          {/* 12-Angula measurement bracket on gnomon */}
          <line x1="108" y1="52" x2="108" y2="120" stroke="#5B2333" strokeWidth="1" />
          <line x1="104" y1="52" x2="112" y2="52" stroke="#5B2333" strokeWidth="1" />
          <line x1="104" y1="120" x2="112" y2="120" stroke="#5B2333" strokeWidth="1" />
          <text x="102" y="90" textAnchor="end" fill="#5B2333" fontSize="8" fontWeight="bold">12 Angula</text>

          {/* Top Label */}
          <rect x="14" y="12" width="105" height="20" rx="4" fill="#FCFAF2" stroke="#B5651D" strokeWidth="1" />
          <text x="66" y="26" textAnchor="middle" fill="#B5651D" fontSize="9" fontWeight="bold">Shadow Stick (12 units)</text>
        </svg>
      );

    case 'tarazu':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tarazu Balance diagram">
          <rect width="240" height="180" rx="8" fill="#F4EEDB" />
          {/* Central Stand & Base */}
          <path d="M120 25 L120 145" stroke="#5B2333" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="120" cy="148" rx="45" ry="12" fill="#E2D7C3" stroke="#5B2333" strokeWidth="2" />
          
          {/* Fulcrum and Pivot Ring */}
          <circle cx="120" cy="45" r="7" fill="#C9A227" stroke="#5B2333" strokeWidth="2" />
          {/* Center Indicator Needle */}
          <polygon points="120,28 118,45 122,45" fill="#B5651D" />
          <path d="M112 30 A 10 10 0 0 1 128 30" stroke="#8C3F0D" strokeWidth="1.5" fill="none" />

          {/* Horizontal Beam (Tula Danda) */}
          <rect x="42" y="42" width="156" height="6" rx="2" fill="#D98236" stroke="#8C3F0D" strokeWidth="1.5" />

          {/* Left Pan Strings & Pan */}
          <line x1="50" y1="46" x2="35" y2="105" stroke="#8C3F0D" strokeWidth="1.2" />
          <line x1="50" y1="46" x2="65" y2="105" stroke="#8C3F0D" strokeWidth="1.2" />
          <path d="M28 105 Q50 120 72 105 Z" fill="#C9A227" stroke="#8C3F0D" strokeWidth="1.8" />
          {/* Left Pan Content: Red Ratti Seeds & Tola weights */}
          <circle cx="45" cy="106" r="3" fill="#D94E34" />
          <circle cx="52" cy="105" r="3" fill="#D94E34" />
          <circle cx="48" cy="102" r="3" fill="#D94E34" />
          <rect x="56" y="99" width="8" height="7" rx="1" fill="#8C3F0D" />
          <text x="50" y="132" textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">Ratti & Tola</text>

          {/* Right Pan Strings & Pan */}
          <line x1="190" y1="46" x2="175" y2="105" stroke="#8C3F0D" strokeWidth="1.2" />
          <line x1="190" y1="46" x2="205" y2="105" stroke="#8C3F0D" strokeWidth="1.2" />
          <path d="M168 105 Q190 120 212 105 Z" fill="#C9A227" stroke="#8C3F0D" strokeWidth="1.8" />
          {/* Right Pan Content: Gold nuggets / Ghee */}
          <circle cx="185" cy="104" r="4.5" fill="#E9C46A" stroke="#8C3F0D" strokeWidth="1" />
          <circle cx="194" cy="103" r="3.5" fill="#E9C46A" stroke="#8C3F0D" strokeWidth="1" />
          <text x="190" y="132" textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">Item / Gold</text>

          {/* Physics Torques Equality Badge */}
          <rect x="68" y="156" width="104" height="18" rx="9" fill="#FCFAF2" stroke="#C9A227" strokeWidth="1.2" />
          <text x="120" y="169" textAnchor="middle" fill="#2D231E" fontSize="9" fontWeight="bold" fontFamily="monospace">m₁ · L₁ = m₂ · L₂</text>
        </svg>
      );

    case 'dhanusha':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dhanusha and Mana Danda diagram">
          <rect width="240" height="180" rx="8" fill="#F4EEDB" />

          {/* Ancient Bow curve (Dhanus) representing human height */}
          <path d="M35 150 Q15 90 35 30" stroke="#8C3F0D" strokeWidth="4" strokeLinecap="round" />
          <line x1="35" y1="30" x2="35" y2="150" stroke="#5B2333" strokeWidth="1" strokeDasharray="3 3" />
          <text x="12" y="93" fill="#8C3F0D" fontSize="8.5" fontWeight="bold" transform="rotate(-90 12,93)">Dhanus (~1.83m)</text>

          {/* Straight Measuring Staff (Mana Danda) */}
          <rect x="75" y="70" width="145" height="16" rx="2" fill="#EFE8D3" stroke="#5B2333" strokeWidth="2" />

          {/* 4 Cubit / Hasta Divisions */}
          <line x1="111" y1="70" x2="111" y2="86" stroke="#5B2333" strokeWidth="2" />
          <line x1="147" y1="70" x2="147" y2="86" stroke="#5B2333" strokeWidth="2" />
          <line x1="183" y1="70" x2="183" y2="86" stroke="#5B2333" strokeWidth="2" />

          {/* Small Angula Notches */}
          {[...Array(16)].map((_, i) => (
            <line key={i} x1={75 + i * 9.06} y1="70" x2={75 + i * 9.06} y2="76" stroke="#B5651D" strokeWidth="1" />
          ))}

          {/* Labels for Hasta */}
          <text x="93" y="82" textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">1 Hasta</text>
          <text x="129" y="82" textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">2 Hasta</text>
          <text x="165" y="82" textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">3 Hasta</text>
          <text x="201" y="82" textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">4 Hasta</text>

          {/* Total Length Bracket */}
          <line x1="75" y1="102" x2="220" y2="102" stroke="#B5651D" strokeWidth="1.5" />
          <line x1="75" y1="97" x2="75" y2="107" stroke="#B5651D" strokeWidth="1.5" />
          <line x1="220" y1="97" x2="220" y2="107" stroke="#B5651D" strokeWidth="1.5" />
          <text x="147" y="117" textAnchor="middle" fill="#B5651D" fontSize="9.5" fontWeight="bold">1 Danda = 96 Angulas ≈ 1.83 m (6 ft)</text>

          {/* Anatomical Comparison: Human Height */}
          <rect x="75" y="132" width="145" height="34" rx="4" fill="#FCFAF2" stroke="#E2D7C3" strokeWidth="1" />
          <circle cx="95" cy="144" r="5" fill="#C9A227" />
          <line x1="95" y1="149" x2="95" y2="160" stroke="#C9A227" strokeWidth="2" />
          <line x1="90" y1="154" x2="100" y2="154" stroke="#C9A227" strokeWidth="1.5" />
          <text x="110" y="146" fill="#2D231E" fontSize="8.5" fontWeight="bold">Human Scale Match</text>
          <text x="110" y="157" fill="#6B5B52" fontSize="7.5">Tall adult height from crown to sole</text>
        </svg>
      );

    case 'rajju':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rajju Survey Rope diagram">
          <rect width="240" height="180" rx="8" fill="#F4EEDB" />

          {/* Field Grid */}
          <line x1="20" y1="145" x2="220" y2="145" stroke="#C8D4A8" strokeWidth="3" />
          <path d="M30 145 L210 145" stroke="#7E9A4B" strokeWidth="1" strokeDasharray="6 6" />

          {/* Knotted Survey Rope forming a 3-4-5 Triangle (Sulba Sutra geometry) */}
          <polygon points="50,140 170,140 50,50" fill="#FCFAF2" fillOpacity="0.7" stroke="#8C3F0D" strokeWidth="2" strokeDasharray="4 2" />

          {/* 90-degree right angle indicator */}
          <rect x="50" y="125" width="15" height="15" fill="none" stroke="#5B2333" strokeWidth="1.5" />
          <circle cx="57" cy="132" r="1.5" fill="#5B2333" />

          {/* Knots on horizontal base (4 units) */}
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={`b-${i}`} cx={50 + i * 30} cy="140" r="3.5" fill="#B5651D" stroke="#FCFAF2" strokeWidth="1" />
          ))}
          {/* Knots on vertical altitude (3 units) */}
          {[0, 1, 2, 3].map((i) => (
            <circle key={`v-${i}`} cx="50" cy={140 - i * 30} r="3.5" fill="#B5651D" stroke="#FCFAF2" strokeWidth="1" />
          ))}
          {/* Knots on hypotenuse (5 units) */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={`h-${i}`} cx={50 + i * 24} cy={50 + i * 18} r="3.5" fill="#C9A227" stroke="#5B2333" strokeWidth="1" />
          ))}

          {/* Labels for 3-4-5 Triples */}
          <text x="110" y="156" textAnchor="middle" fill="#5B2333" fontSize="9" fontWeight="bold">Base = 4 Knots</text>
          <text x="32" y="95" textAnchor="end" fill="#5B2333" fontSize="9" fontWeight="bold">Alt = 3</text>
          <text x="125" y="86" fill="#8C3F0D" fontSize="9" fontWeight="bold">Hypotenuse = 5 Knots</text>

          {/* Sulba Sutra badge */}
          <rect x="110" y="15" width="115" height="26" rx="4" fill="#FCFAF2" stroke="#B5651D" strokeWidth="1" />
          <text x="167" y="27" textAnchor="middle" fill="#B5651D" fontSize="8" fontWeight="bold">Sulba Sutra (800 BCE)</text>
          <text x="167" y="37" textAnchor="middle" fill="#6B5B52" fontSize="7.5">Right-angle land surveying</text>
        </svg>
      );

    case 'nalika':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nalika Yantra diagram">
          <rect width="240" height="180" rx="8" fill="#F4EEDB" />

          {/* Night Sky Horizon Background Arc */}
          <path d="M30 150 Q120 120 210 150" stroke="#C9A227" strokeWidth="1.5" strokeDasharray="2 2" />

          {/* Sighting Tube (Nalika) tilted towards star */}
          <g transform="rotate(-32 90 120)">
            <rect x="40" y="114" width="130" height="12" rx="3" fill="#D98236" stroke="#5B2333" strokeWidth="2" />
            <line x1="40" y1="120" x2="170" y2="120" stroke="#8C3F0D" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="170" cy="120" r="7" fill="#FCFAF2" stroke="#5B2333" strokeWidth="1.5" />
            <line x1="170" y1="113" x2="170" y2="127" stroke="#5B2333" strokeWidth="1" />
            <line x1="163" y1="120" x2="177" y2="120" stroke="#5B2333" strokeWidth="1" />
          </g>

          {/* Target Star / Planet */}
          <polygon points="205,32 208,40 216,43 208,46 205,54 202,46 194,43 202,40" fill="#C9A227" />
          <line x1="162" y1="65" x2="195" y2="47" stroke="#C9A227" strokeWidth="1" strokeDasharray="2 2" />
          <text x="200" y="24" fill="#8C3F0D" fontSize="8.5" fontWeight="bold">Star Sighting</text>

          {/* Stand and Quadrant Arc */}
          <path d="M70 120 A 45 45 0 0 1 115 155" stroke="#B5651D" strokeWidth="2" fill="none" />
          <line x1="70" y1="120" x2="70" y2="160" stroke="#5B2333" strokeWidth="3" />
          <ellipse cx="70" cy="162" rx="25" ry="6" fill="#E2D7C3" stroke="#5B2333" strokeWidth="1.5" />

          {/* Hanging Plumb Line (Lambaka) */}
          <line x1="90" y1="120" x2="90" y2="155" stroke="#5B2333" strokeWidth="1.5" />
          <circle cx="90" cy="157" r="3.5" fill="#5B2333" />
          <text x="96" y="157" fill="#5B2333" fontSize="7.5" fontWeight="bold">Plumb Line</text>

          {/* Angle Elevation Tag */}
          <rect x="12" y="14" width="118" height="22" rx="4" fill="#FCFAF2" stroke="#B5651D" strokeWidth="1" />
          <text x="71" y="28" textAnchor="middle" fill="#B5651D" fontSize="8.5" fontWeight="bold">Angular Altitude Sighter</text>
        </svg>
      );

    case 'kudava':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kudava and Prastha vessels diagram">
          <rect width="240" height="180" rx="8" fill="#F4EEDB" />

          {/* 4 Vessels in order: Kudava (0.25L), Prastha (1L), Adhaka (4L), Drona (16L) */}
          {/* Kudava */}
          <rect x="20" y="105" width="28" height="35" rx="3" fill="#D98236" stroke="#8C3F0D" strokeWidth="1.5" />
          <ellipse cx="34" cy="105" rx="14" ry="4" fill="#F4A261" stroke="#8C3F0D" strokeWidth="1" />
          <text x="34" y="153" textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">Kudava</text>
          <text x="34" y="163" textAnchor="middle" fill="#6B5B52" fontSize="7">0.25 L</text>

          {/* Multiplier arrow */}
          <text x="56" y="125" fill="#B5651D" fontSize="9" fontWeight="bold">×4</text>

          {/* Prastha */}
          <rect x="68" y="90" width="40" height="50" rx="4" fill="#D98236" stroke="#8C3F0D" strokeWidth="1.5" />
          <ellipse cx="88" cy="90" rx="20" ry="5" fill="#F4A261" stroke="#8C3F0D" strokeWidth="1" />
          <text x="88" y="153" textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">Prastha</text>
          <text x="88" y="163" textAnchor="middle" fill="#6B5B52" fontSize="7">1.0 L</text>

          <text x="116" y="125" fill="#B5651D" fontSize="9" fontWeight="bold">×4</text>

          {/* Adhaka */}
          <rect x="130" y="70" width="48" height="70" rx="5" fill="#D98236" stroke="#8C3F0D" strokeWidth="2" />
          <ellipse cx="154" cy="70" rx="24" ry="6" fill="#F4A261" stroke="#8C3F0D" strokeWidth="1.5" />
          <text x="154" y="153" textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">Adhaka</text>
          <text x="154" y="163" textAnchor="middle" fill="#6B5B52" fontSize="7">4.0 L</text>

          <text x="184" y="125" fill="#B5651D" fontSize="9" fontWeight="bold">×4</text>

          {/* Drona */}
          <path d="M194 50 L234 50 L228 140 L200 140 Z" fill="#C9A227" stroke="#8C3F0D" strokeWidth="2" />
          <ellipse cx="214" cy="50" rx="20" ry="5" fill="#E9C46A" stroke="#8C3F0D" strokeWidth="1.5" />
          <text x="214" y="153" textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">Drona</text>
          <text x="214" y="163" textAnchor="middle" fill="#6B5B52" fontSize="7">16.0 L</text>

          {/* Top Label */}
          <rect x="42" y="12" width="156" height="20" rx="4" fill="#FCFAF2" stroke="#B5651D" strokeWidth="1" />
          <text x="120" y="25" textAnchor="middle" fill="#B5651D" fontSize="9" fontWeight="bold">4:1 Power-of-Four Volume Hierarchy</text>
        </svg>
      );

    case 'chakra':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chakra Yantra diagram">
          <rect width="240" height="180" rx="8" fill="#F4EEDB" />
          {/* Suspension ring at top */}
          <circle cx="120" cy="20" r="8" fill="none" stroke="#5B2333" strokeWidth="2.5" />
          <line x1="120" y1="28" x2="120" y2="35" stroke="#5B2333" strokeWidth="3" />

          {/* Outer Graduated 360° Ring */}
          <circle cx="120" cy="100" r="62" fill="#FCFAF2" stroke="#8C3F0D" strokeWidth="2.5" />
          <circle cx="120" cy="100" r="50" fill="#EFE8D3" stroke="#B5651D" strokeWidth="1.5" />

          {/* 360 Degree Tick Marks */}
          {[...Array(12)].map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 120 + 50 * Math.cos(angle);
            const y1 = 100 + 50 * Math.sin(angle);
            const x2 = 120 + 62 * Math.cos(angle);
            const y2 = 100 + 62 * Math.sin(angle);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5B2333" strokeWidth="1.5" />;
          })}

          {/* Central Pivot */}
          <circle cx="120" cy="100" r="5" fill="#5B2333" />

          {/* Rotating Sighting Index Arm (Pattika) */}
          <line x1="80" y1="130" x2="160" y2="70" stroke="#D98236" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="163,68 158,74 154,69" fill="#5B2333" />

          {/* Annotations */}
          <text x="120" y="103" textAnchor="middle" fill="#FCFAF2" fontSize="6.5" fontWeight="bold">Center</text>
          <text x="120" y="174" textAnchor="middle" fill="#5B2333" fontSize="8.5" fontWeight="bold">360° Graduated Astrolabe Ring</text>
        </svg>
      );

    case 'yasti':
      return (
        <svg viewBox="0 0 240 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Yasti Yantra Cross-staff diagram">
          <rect width="240" height="180" rx="8" fill="#F4EEDB" />
          
          {/* Ground line */}
          <line x1="20" y1="150" x2="225" y2="150" stroke="#C8D4A8" strokeWidth="2" />
          
          {/* Distant Tall Tree / Temple Tower on Right */}
          <polygon points="195,150 205,150 202,60 198,60" fill="#8C3F0D" />
          <path d="M185 90 Q200 35 215 90 Q220 110 200 120 Q180 110 185 90 Z" fill="#7E9A4B" stroke="#526E2D" strokeWidth="1.5" />
          <line x1="200" y1="40" x2="200" y2="150" stroke="#5B2333" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="200" y="32" textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">Target Height (H)</text>

          {/* Observer on Left holding horizontal Yasti staff */}
          <circle cx="45" cy="115" r="5" fill="#C9A227" />
          <line x1="45" y1="120" x2="45" y2="150" stroke="#5B2333" strokeWidth="2" />
          
          {/* Main Main Staff (d) held horizontally at eye level */}
          <line x1="48" y1="115" x2="105" y2="115" stroke="#8C3F0D" strokeWidth="3" strokeLinecap="round" />
          
          {/* Vertical Cross-Piece (h) sliding on staff */}
          <line x1="90" y1="95" x2="90" y2="135" stroke="#5B2333" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="90" cy="115" r="2.5" fill="#C9A227" />

          {/* Sighting Rays (Similar Triangles) */}
          <line x1="45" y1="115" x2="200" y2="40" stroke="#B5651D" strokeWidth="1.2" strokeDasharray="2 2" />
          <line x1="45" y1="115" x2="200" y2="150" stroke="#B5651D" strokeWidth="1.2" strokeDasharray="2 2" />
          
          {/* Small observer triangle bracket */}
          <text x="68" y="110" textAnchor="middle" fill="#8C3F0D" fontSize="7" fontWeight="bold">Staff (d)</text>
          <text x="96" y="103" fill="#5B2333" fontSize="7" fontWeight="bold">Cross (h)</text>

          {/* Distance baseline marker */}
          <line x1="45" y1="162" x2="200" y2="162" stroke="#B5651D" strokeWidth="1" />
          <line x1="45" y1="158" x2="45" y2="166" stroke="#B5651D" strokeWidth="1" />
          <line x1="200" y1="158" x2="200" y2="166" stroke="#B5651D" strokeWidth="1" />
          <text x="122" y="172" textAnchor="middle" fill="#B5651D" fontSize="8" fontWeight="bold">Distance to Object (D)</text>

          {/* Formula Badge */}
          <rect x="15" y="12" width="130" height="22" rx="4" fill="#FCFAF2" stroke="#B5651D" strokeWidth="1" />
          <text x="80" y="26" textAnchor="middle" fill="#5B2333" fontSize="8.5" fontWeight="bold">H / D = h / d (Similar Triangles)</text>
        </svg>
      );

    default:
      return null;
  }
};
