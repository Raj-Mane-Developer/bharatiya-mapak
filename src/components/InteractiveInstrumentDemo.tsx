import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Play, Pause, RotateCcw, Sun, Compass, Ruler } from 'lucide-react';

interface InteractiveInstrumentDemoProps {
  type: 'ghatika' | 'shanku' | 'tarazu' | 'dhanusha' | 'rajju' | 'nalika' | 'kudava' | 'chakra' | 'yasti';
}

export const InteractiveInstrumentDemo: React.FC<InteractiveInstrumentDemoProps> = ({ type }) => {
  const { t } = useLanguage();
  const sim = t.sim;

  // -------------------------------------------------------------
  // 1. SHANKU YANTRA STATE (Sundial / Gnomon)
  // -------------------------------------------------------------
  const [sunMinutes, setSunMinutes] = useState<number>(600); // 10:00 AM (minutes from midnight: 6:00 AM = 360 to 6:00 PM = 1080)
  
  // Convert minutes to angle and shadow
  const shankuTimeHour = Math.floor(sunMinutes / 60);
  const shankuTimeMin = sunMinutes % 60;
  const shankuHour12 = shankuTimeHour % 12 === 0 ? 12 : shankuTimeHour % 12;
  const shankuAmPm = sunMinutes < 720 ? 'AM' : 'PM';
  const shankuTime12Hr = `${shankuHour12}:${shankuTimeMin.toString().padStart(2, '0')} ${shankuAmPm}`;
  const shankuTimeStr = `${shankuTimeHour.toString().padStart(2, '0')}:${shankuTimeMin.toString().padStart(2, '0')}`;
  
  // Solar Altitude angle: Peak 75° at noon (720 min), 5° at 6:00 AM / 6:00 PM
  const timeFraction = (sunMinutes - 360) / 720; // 0 to 1
  const solarAltitudeDeg = Math.max(5, Math.sin(timeFraction * Math.PI) * 75);
  const solarAltitudeRad = (solarAltitudeDeg * Math.PI) / 180;
  const cotTheta = 1 / Math.tan(solarAltitudeRad);
  const gnomonHeightAngulas = 12;
  const shadowLengthAngulas = gnomonHeightAngulas * cotTheta;
  const shadowLengthCm = shadowLengthAngulas * 1.763;
  // Shadow direction on ground (West in morning, East in afternoon)
  const shadowDirectionDeg = 270 - (timeFraction * 180); // 270° (West) to 90° (East)

  // -------------------------------------------------------------
  // 2. CHAKRA YANTRA STATE (360° Astrolabe)
  // -------------------------------------------------------------
  const [chakraAngle, setChakraAngle] = useState<number>(45); // 0 to 360 degrees
  const chakraKalas = Math.round((chakraAngle % 1) * 60);
  const chakraZenith = Math.abs(90 - (chakraAngle % 180));

  // -------------------------------------------------------------
  // 3. NALIKA YANTRA STATE (Astronomical Sighting Tube)
  // -------------------------------------------------------------
  const [nalikaElevation, setNalikaElevation] = useState<number>(38); // 0 to 90 degrees
  
  // -------------------------------------------------------------
  // 4. DHANUSHA / MANA DANDA STATE (Measuring Staff)
  // -------------------------------------------------------------
  const [dandaAngulas, setDandaAngulas] = useState<number>(48); // 0 to 96 angulas
  const dandaHastas = (dandaAngulas / 24).toFixed(2);
  const dandaCm = (dandaAngulas * 1.763).toFixed(1);
  const dandaInches = (dandaAngulas * 1.763 / 2.54).toFixed(1);
  const dandaFeet = (dandaAngulas * 1.763 / 30.48).toFixed(2);

  // -------------------------------------------------------------
  // 5. RAJJU STATE (Knotted Survey Rope / Pythagorean Triples)
  // -------------------------------------------------------------
  const [rajjuTripleIndex, setRajjuTripleIndex] = useState<number>(0);
  const RAJJU_TRIPLES = [
    { a: 3, b: 4, c: 5, name: '3-4-5 (Baudhayana Altar)', knots: 12, use: 'Right-angle cornerstone layout' },
    { a: 5, b: 12, c: 13, name: '5-12-13 (Mahavedi Arena)', knots: 30, use: 'Large temple grounds survey' },
    { a: 8, b: 15, c: 17, name: '8-15-17 (Shyenachiti Altar)', knots: 40, use: 'Sacred hawk-altar geometry' },
  ];
  const activeTriple = RAJJU_TRIPLES[rajjuTripleIndex];

  // -------------------------------------------------------------
  // 6. TARAZU / TULA YANTRA STATE (Two-Pan Balance Scale)
  // -------------------------------------------------------------
  const [leftWeightGrams, setLeftWeightGrams] = useState<number>(23.33); // e.g. 2 Tolas (23.33g)
  const [rightWeightGrams, setRightWeightGrams] = useState<number>(23.33);
  const weightDiff = rightWeightGrams - leftWeightGrams;
  // Beam tilt angle in degrees (-20° to +20°)
  const beamAngle = Math.max(-18, Math.min(18, weightDiff * 3.5));

  // -------------------------------------------------------------
  // 7. YASTI YANTRA STATE (Cross-Staff / Similar Triangles)
  // -------------------------------------------------------------
  const [yastiDistanceM, setYastiDistanceM] = useState<number>(20); // Distance D: 5m to 50m
  const [yastiCrossCm, setYastiCrossCm] = useState<number>(35); // Cross-piece height h: 10cm to 70cm
  const yastiStaffLengthM = 1.0; // Standard 1-meter staff d
  const eyeHeightM = 1.6;
  const calculatedHeightM = (yastiDistanceM * (yastiCrossCm / 100) / yastiStaffLengthM) + eyeHeightM;

  // -------------------------------------------------------------
  // 8. GHATIKA YANTRA STATE (Water Clock / Clepsydra)
  // -------------------------------------------------------------
  const [ghatikaSeconds, setGhatikaSeconds] = useState<number>(0); // 0 to 1440 seconds (24 mins)
  const [isGhatikaRunning, setIsGhatikaRunning] = useState<boolean>(false);
  const [ghatikaSpeed, setGhatikaSpeed] = useState<number>(30); // 30x fast demo

  useEffect(() => {
    let interval: any = null;
    if (isGhatikaRunning) {
      interval = setInterval(() => {
        setGhatikaSeconds((prev) => {
          if (prev >= 1440) {
            setIsGhatikaRunning(false);
            return 1440;
          }
          return Math.min(1440, prev + (ghatikaSpeed * 0.2));
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isGhatikaRunning, ghatikaSpeed]);

  const ghatikaFraction = ghatikaSeconds / 1440;
  const ghatikaMinsLeft = Math.floor((1440 - ghatikaSeconds) / 60);
  const ghatikaSecsLeft = Math.floor((1440 - ghatikaSeconds) % 60);

  // -------------------------------------------------------------
  // 9. KUDAVA / PRASTHA VOLUME STATE
  // -------------------------------------------------------------
  const [kudavaCount, setKudavaCount] = useState<number>(3); // 1 to 16 Kudavas (0.25L each)
  const totalVolumeLiters = kudavaCount * 0.25;
  const dronaFilled = Math.floor(totalVolumeLiters / 16);
  const adhakaFilled = Math.floor((totalVolumeLiters % 16) / 4);
  const prasthaFilled = Math.floor((totalVolumeLiters % 4) / 1);
  const kudavaRem = (totalVolumeLiters % 1) / 0.25;

  // =============================================================
  // RENDER PER INSTRUMENT TYPE
  // =============================================================
  switch (type) {
    // -----------------------------------------------------------
    // 1. SHANKU YANTRA
    // -----------------------------------------------------------
    case 'shanku': {
      const cx = 120;
      const cy = 115;
      const svgShadowLength = Math.min(75, Math.max(10, cotTheta * 18));

      const sunArcAngle = (timeFraction * Math.PI);
      const sunSvgX = 120 - 95 * Math.cos(sunArcAngle);
      const sunSvgY = 120 - 90 * Math.sin(sunArcAngle);

      // Shadow falls exactly opposite the sun as seen from the gnomon base: mirrored horizontal
      // direction from the sun (sun East -> shadow West, sun West -> shadow East), and shrinks
      // toward the gnomon base as the sun approaches zenith at solar noon.
      const sunOffsetSign = -Math.cos(sunArcAngle); // matches sign of (sunSvgX - cx)
      const shadowX = cx - sunOffsetSign * svgShadowLength;
      const shadowY = cy + (svgShadowLength * 0.45) * (1 - Math.sin(sunArcAngle));
      const shadowAngleDeg = (Math.atan2(shadowY - cy, shadowX - cx) * 180) / Math.PI;

      return (
        <div className="space-y-4 w-full">
          <div className="relative w-full h-56 bg-[#FCFAF2] rounded-xl border border-[#E2D7C3] overflow-hidden flex items-center justify-center p-2 shadow-inner">
            <svg viewBox="0 0 240 180" className="w-full h-full" fill="none">
              <defs>
                {/* Realistic cast shadow gradient: dark/sharp at gnomon base to soft/diffuse at tip */}
                <linearGradient id="shankuShadowGrad" x1={cx} y1={cy} x2={shadowX} y2={shadowY} gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1E120A" stopOpacity="0.88" />
                  <stop offset="50%" stopColor="#3E2515" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#784C28" stopOpacity="0.35" />
                </linearGradient>
                {/* Soft penumbra blur filter */}
                <filter id="shadowPenumbraBlur" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="0.6" />
                </filter>
              </defs>

              <rect width="240" height="180" fill={sunMinutes < 450 || sunMinutes > 990 ? '#EFE2D0' : '#F7F3E8'} />
              <path d="M25 120 A 95 90 0 0 1 215 120" stroke="#C9A227" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />

              <g transform={`translate(${sunSvgX}, ${sunSvgY})`}>
                <circle r="14" fill="#C9A227" fillOpacity="0.25" />
                <circle r="9" fill="#C9A227" stroke="#B5651D" strokeWidth="1.5" />
                <line x1="0" y1="-12" x2="0" y2="-15" stroke="#B5651D" strokeWidth="1.5" />
                <line x1="0" y1="12" x2="0" y2="15" stroke="#B5651D" strokeWidth="1.5" />
                <line x1="-12" y1="0" x2="-15" y2="0" stroke="#B5651D" strokeWidth="1.5" />
                <line x1="12" y1="0" x2="15" y2="0" stroke="#B5651D" strokeWidth="1.5" />
              </g>

              <line x1={sunSvgX} y1={sunSvgY} x2={cx} y2="60" stroke="#C9A227" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.7" />

              <ellipse cx={cx} cy={cy} rx="85" ry="36" fill="#FFFFFF" stroke="#E2D7C3" strokeWidth="2" />
              <ellipse cx={cx} cy={cy} rx="65" ry="26" fill="none" stroke="#C9A227" strokeWidth="1.2" strokeDasharray="3 2" />
              <ellipse cx={cx} cy={cy} rx="40" ry="16" fill="none" stroke="#E2D7C3" strokeWidth="1" />
              <ellipse cx={cx} cy={cy} rx="18" ry="7" fill="none" stroke="#B5651D" strokeWidth="1" />

              <line x1="35" y1={cy} x2="205" y2={cy} stroke="#B5651D" strokeWidth="1.2" strokeDasharray="2 2" />
              <line x1={cx} y1={cy - 36} x2={cx} y2={cy + 36} stroke="#B5651D" strokeWidth="1.2" strokeDasharray="2 2" />
              
              <text x="15" y={cy + 3} fill="#B5651D" fontSize="8" fontWeight="bold">{sim.shanku.east}</text>
              <text x="210" y={cy + 3} fill="#B5651D" fontSize="8" fontWeight="bold">{sim.shanku.west}</text>
              <text x={cx} y={cy - 40} textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">{sim.shanku.north}</text>
              <text x={cx} y={cy + 47} textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">{sim.shanku.south}</text>

              {/* Rendered Cast Shadow with Gradient & Soft Penumbra Blur */}
              <polygon
                points={`${cx - 2.5},${cy} ${cx + 2.5},${cy} ${shadowX + 3},${shadowY} ${shadowX - 3},${shadowY}`}
                fill="url(#shankuShadowGrad)"
                filter="url(#shadowPenumbraBlur)"
              />

              {/* Gnomon Vertical Pin */}
              <rect x={cx - 2.5} y="60" width="5" height="55" rx="1.5" fill="#8C3F0D" stroke="#5B2333" strokeWidth="1.5" />
              <polygon points={`${cx},54 ${cx - 3.5},62 ${cx + 3.5},62`} fill="#B5651D" />
              <circle cx={cx} cy={cy} r="3" fill="#5B2333" />

              {/* Orange Arrowhead marker pointing at shadow tip direction */}
              <g transform={`translate(${shadowX}, ${shadowY}) rotate(${shadowAngleDeg})`}>
                <polygon points="0,0 -8,-4 -5,0 -8,4" fill="#EA580C" stroke="#7C2D12" strokeWidth="0.8" />
                <circle cx="0" cy="0" r="1.8" fill="#F97316" stroke="#C2410C" strokeWidth="0.5" />
              </g>
            </svg>

            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-[#C9A227]/40 text-right shadow-xs">
              <span className="text-[10px] text-[#6B5B52] block uppercase font-bold">{sim.shanku.solarAltitude}</span>
              <span className="font-mono font-bold text-sm text-[#B5651D]">{solarAltitudeDeg.toFixed(1)}°</span>
            </div>
          </div>

          <div className="bg-[#F7F3E8] p-3.5 rounded-xl border border-[#C9A227]/40 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <label htmlFor="shanku-time-slider" className="text-xs font-bold text-[#5B2333] flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-[#B5651D]" />
                <span>{sim.shanku.dragTimeOfDay}: <strong className="text-[#B5651D]">{shankuTime12Hr}</strong></span>
              </label>
              <span className="text-[11px] font-mono text-[#6B5B52]">
                {sim.shanku.shadow}: <strong className="text-[#5B2333]">{shadowLengthAngulas.toFixed(1)} {sim.shanku.angulas}</strong> ({shadowLengthCm.toFixed(1)} cm)
              </span>
            </div>

            <input
              id="shanku-time-slider"
              type="range"
              min="380"
              max="1060"
              step="5"
              value={sunMinutes}
              onChange={(e) => setSunMinutes(Number(e.target.value))}
              className="w-full accent-[#B5651D] cursor-pointer h-2 bg-[#E2D7C3] rounded-lg"
            />

            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { label: sim.shanku.morning, mins: 510 },
                { label: sim.shanku.solarNoon, mins: 720 },
                { label: sim.shanku.afternoon, mins: 930 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => setSunMinutes(preset.mins)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                    Math.abs(sunMinutes - preset.mins) < 15
                      ? 'bg-[#5B2333] text-white'
                      : 'bg-white border border-[#E2D7C3] text-[#555555] hover:bg-[#E4DFC8]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-[#E2D7C3] text-[11px] text-[#333333] flex flex-col sm:flex-row sm:items-center justify-between font-mono gap-1">
              <span>{sim.shanku.formula}</span>
              <span className="text-[#B5651D] font-bold">12 × cot({solarAltitudeDeg.toFixed(1)}°) = {shadowLengthAngulas.toFixed(2)} Angula</span>
            </div>
          </div>
        </div>
      );
    }

    // -----------------------------------------------------------
    // 2. CHAKRA YANTRA
    // -----------------------------------------------------------
    case 'chakra': {
      const cx = 120;
      const cy = 90;
      const radius = 62;
      const armAngleRad = (chakraAngle * Math.PI) / 180;
      const armX = cx + (radius + 8) * Math.cos(armAngleRad);
      const armY = cy + (radius + 8) * Math.sin(armAngleRad);
      const backX = cx - 25 * Math.cos(armAngleRad);
      const backY = cy - 25 * Math.sin(armAngleRad);

      return (
        <div className="space-y-4 w-full">
          <div className="relative w-full h-56 bg-[#FCFAF2] rounded-xl border border-[#E2D7C3] overflow-hidden flex items-center justify-center p-2 shadow-inner">
            <svg viewBox="0 0 240 180" className="w-full h-full" fill="none">
              <rect width="240" height="180" fill="#F7F3E8" />
              <circle cx={cx} cy="16" r="7" fill="none" stroke="#5B2333" strokeWidth="2.5" />
              <line x1={cx} y1="23" x2={cx} y2="28" stroke="#5B2333" strokeWidth="3" />

              <circle cx={cx} cy={cy} r={radius} fill="#FFFFFF" stroke="#8C3F0D" strokeWidth="2.5" />
              <circle cx={cx} cy={cy} r={radius - 12} fill="#F7F3E8" stroke="#B5651D" strokeWidth="1.2" />

              {[...Array(24)].map((_, i) => {
                const angle = (i * 15 * Math.PI) / 180;
                const isMajor = i % 2 === 0;
                const rInner = isMajor ? radius - 12 : radius - 7;
                const x1 = cx + rInner * Math.cos(angle);
                const y1 = cy + rInner * Math.sin(angle);
                const x2 = cx + radius * Math.cos(angle);
                const y2 = cy + radius * Math.sin(angle);
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#5B2333"
                    strokeWidth={isMajor ? 1.5 : 0.8}
                  />
                );
              })}

              <text x={cx + radius - 18} y={cy + 3} fill="#5B2333" fontSize="7" fontWeight="bold">0° (East)</text>
              <text x={cx} y={cy + radius - 15} textAnchor="middle" fill="#5B2333" fontSize="7" fontWeight="bold">90° (South)</text>
              <text x={cx - radius + 18} y={cy + 3} textAnchor="end" fill="#5B2333" fontSize="7" fontWeight="bold">180° (West)</text>
              <text x={cx} y={cy - radius + 18} textAnchor="middle" fill="#5B2333" fontSize="7" fontWeight="bold">270° (North)</text>

              <path
                d={`M ${cx} ${cy} L ${cx + 35} ${cy} A 35 35 0 0 1 ${cx + 35 * Math.cos(armAngleRad)} ${cy + 35 * Math.sin(armAngleRad)} Z`}
                fill="#C9A227"
                fillOpacity="0.25"
              />

              <line x1={backX} y1={backY} x2={armX} y2={armY} stroke="#B5651D" strokeWidth="4" strokeLinecap="round" />
              <circle cx={cx} cy={cy} r="6" fill="#5B2333" stroke="#FCFAF2" strokeWidth="1.5" />
              <circle cx={armX} cy={armY} r="3" fill="#5B2333" />
            </svg>

            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-[#C9A227]/40 text-right shadow-xs">
              <span className="text-[10px] text-[#6B5B52] block uppercase font-bold">{sim.chakra.angleBhagaKala}</span>
              <span className="font-mono font-bold text-sm text-[#B5651D]">{chakraAngle}° {chakraKalas}'</span>
            </div>
          </div>

          <div className="bg-[#F7F3E8] p-3.5 rounded-xl border border-[#C9A227]/40 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <label htmlFor="chakra-angle-slider" className="text-xs font-bold text-[#5B2333] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#B5651D]" />
                <span>{sim.chakra.rotatePattika}: <strong className="text-[#B5651D]">{chakraAngle}°</strong></span>
              </label>
              <span className="text-[11px] font-mono text-[#6B5B52]">
                {sim.chakra.zenithDistance}: <strong className="text-[#5B2333]">{chakraZenith}°</strong>
              </span>
            </div>

            <input
              id="chakra-angle-slider"
              type="range"
              min="0"
              max="360"
              step="1"
              value={chakraAngle}
              onChange={(e) => setChakraAngle(Number(e.target.value))}
              className="w-full accent-[#B5651D] cursor-pointer h-2 bg-[#E2D7C3] rounded-lg"
            />

            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { label: sim.chakra.equinox, deg: 45 },
                { label: sim.chakra.summerSolstice, deg: 68 },
                { label: sim.chakra.winterSolstice, deg: 22 },
                { label: sim.chakra.polarNorth, deg: 270 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => setChakraAngle(preset.deg)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                    chakraAngle === preset.deg
                      ? 'bg-[#5B2333] text-white'
                      : 'bg-white border border-[#E2D7C3] text-[#555555] hover:bg-[#E4DFC8]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-[#E2D7C3] text-[11px] text-[#333333] font-mono">
              <span>{sim.chakra.degreeSub}</span>
            </div>
          </div>
        </div>
      );
    }

    // -----------------------------------------------------------
    // 3. NALIKA YANTRA
    // -----------------------------------------------------------
    case 'nalika': {
      const pivotX = 85;
      const pivotY = 120;
      const tubeLen = 120;
      const elevRad = (nalikaElevation * Math.PI) / 180;
      const tubeEndX = pivotX + tubeLen * Math.cos(-elevRad);
      const tubeEndY = pivotY + tubeLen * Math.sin(-elevRad);

      return (
        <div className="space-y-4 w-full">
          <div className="relative w-full h-56 bg-[#FCFAF2] rounded-xl border border-[#E2D7C3] overflow-hidden flex items-center justify-center p-2 shadow-inner">
            <svg viewBox="0 0 240 180" className="w-full h-full" fill="none">
              <rect width="240" height="180" fill="#F7F3E8" />
              <circle cx={tubeEndX + 15 * Math.cos(-elevRad)} cy={tubeEndY + 15 * Math.sin(-elevRad)} r="4" fill="#C9A227" />
              <circle cx={tubeEndX + 15 * Math.cos(-elevRad)} cy={tubeEndY + 15 * Math.sin(-elevRad)} r="8" fill="#C9A227" fillOpacity="0.3" />
              <line x1={tubeEndX} y1={tubeEndY} x2={tubeEndX + 25 * Math.cos(-elevRad)} y2={tubeEndY + 25 * Math.sin(-elevRad)} stroke="#C9A227" strokeWidth="1" strokeDasharray="2 2" />

              <path d={`M ${pivotX} ${pivotY} L ${pivotX + 60} ${pivotY} A 60 60 0 0 0 ${pivotX} ${pivotY - 60} Z`} fill="#FCFAF2" stroke="#E2D7C3" strokeWidth="1.5" />
              
              <line x1={pivotX} y1={pivotY} x2={pivotX} y2="160" stroke="#5B2333" strokeWidth="4" />
              <ellipse cx={pivotX} cy="162" rx="30" ry="7" fill="#E2D7C3" stroke="#5B2333" strokeWidth="1.5" />

              <line x1={pivotX} y1={pivotY} x2={pivotX} y2="155" stroke="#5B2333" strokeWidth="1.5" />
              <circle cx={pivotX} cy="157" r="4" fill="#5B2333" />
              <text x={pivotX + 8} y="156" fill="#5B2333" fontSize="7.5" fontWeight="bold">{sim.nalika.plumbLine}</text>

              <g>
                <line
                  x1={pivotX - 15 * Math.cos(-elevRad)}
                  y1={pivotY - 15 * Math.sin(-elevRad)}
                  x2={tubeEndX}
                  y2={tubeEndY}
                  stroke="#8C3F0D"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <line
                  x1={pivotX - 15 * Math.cos(-elevRad)}
                  y1={pivotY - 15 * Math.sin(-elevRad)}
                  x2={tubeEndX}
                  y2={tubeEndY}
                  stroke="#D98236"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx={tubeEndX} cy={tubeEndY} r="6" fill="#FCFAF2" stroke="#5B2333" strokeWidth="1.5" />
              </g>

              <circle cx={pivotX} cy={pivotY} r="4.5" fill="#C9A227" stroke="#5B2333" strokeWidth="1.5" />
            </svg>

            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-[#C9A227]/40 text-right shadow-xs">
              <span className="text-[10px] text-[#6B5B52] block uppercase font-bold">{sim.nalika.altitudeAngle}</span>
              <span className="font-mono font-bold text-sm text-[#B5651D]">{nalikaElevation}° 00'</span>
            </div>
          </div>

          <div className="bg-[#F7F3E8] p-3.5 rounded-xl border border-[#C9A227]/40 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <label htmlFor="nalika-elevation-slider" className="text-xs font-bold text-[#5B2333] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#B5651D]" />
                <span>{sim.nalika.tiltTube}: <strong className="text-[#B5651D]">{nalikaElevation}° {sim.nalika.elevation}</strong></span>
              </label>
              <span className="text-[11px] font-mono text-[#6B5B52]">
                {sim.nalika.zenithAngle}: <strong className="text-[#5B2333]">{90 - nalikaElevation}°</strong>
              </span>
            </div>

            <input
              id="nalika-elevation-slider"
              type="range"
              min="0"
              max="90"
              step="1"
              value={nalikaElevation}
              onChange={(e) => setNalikaElevation(Number(e.target.value))}
              className="w-full accent-[#B5651D] cursor-pointer h-2 bg-[#E2D7C3] rounded-lg"
            />

            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { label: sim.nalika.horizon, deg: 0 },
                { label: sim.nalika.poleStar, deg: 28 },
                { label: sim.nalika.orion, deg: 45 },
                { label: sim.nalika.overheadZenith, deg: 90 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => setNalikaElevation(preset.deg)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                    nalikaElevation === preset.deg
                      ? 'bg-[#5B2333] text-white'
                      : 'bg-white border border-[#E2D7C3] text-[#555555] hover:bg-[#E4DFC8]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-[#E2D7C3] text-[11px] text-[#333333] font-mono">
              {sim.nalika.physicsSub}
            </div>
          </div>
        </div>
      );
    }

    // -----------------------------------------------------------
    // 4. DHANUSHA / MANA DANDA
    // -----------------------------------------------------------
    case 'dhanusha': {
      const staffStart = 30;
      const staffWidth = 180;
      const cursorX = staffStart + (dandaAngulas / 96) * staffWidth;

      return (
        <div className="space-y-4 w-full">
          <div className="relative w-full h-56 bg-[#FCFAF2] rounded-xl border border-[#E2D7C3] overflow-hidden flex items-center justify-center p-2 shadow-inner">
            <svg viewBox="0 0 240 180" className="w-full h-full" fill="none">
              <rect width="240" height="180" fill="#F7F3E8" />
              <text x="120" y="22" textAnchor="middle" fill="#5B2333" fontSize="9" fontWeight="bold">
                1 Mana Danda = 4 Hastas = 96 Angulas ≈ 1.83 m (6 Feet)
              </text>

              <rect x={staffStart} y="75" width={staffWidth} height="20" rx="3" fill="#EFE8D3" stroke="#5B2333" strokeWidth="2" />
              <rect x={staffStart} y="75" width={cursorX - staffStart} height="20" rx="2" fill="#C9A227" fillOpacity="0.4" />

              {[1, 2, 3].map((h) => (
                <g key={h}>
                  <line x1={staffStart + h * (staffWidth / 4)} y1="75" x2={staffStart + h * (staffWidth / 4)} y2="95" stroke="#5B2333" strokeWidth="2" />
                  <text x={staffStart + h * (staffWidth / 4)} y="68" textAnchor="middle" fill="#5B2333" fontSize="7.5" fontWeight="bold">{h} Hasta</text>
                </g>
              ))}

              {[...Array(32)].map((_, i) => (
                <line key={i} x1={staffStart + i * (staffWidth / 32)} y1="75" x2={staffStart + i * (staffWidth / 32)} y2="82" stroke="#B5651D" strokeWidth="0.8" />
              ))}

              <line x1={cursorX} y1="45" x2={cursorX} y2="125" stroke="#B5651D" strokeWidth="2.5" strokeDasharray="3 2" />
              <polygon points={`${cursorX},50 ${cursorX - 5},42 ${cursorX + 5},42`} fill="#5B2333" />
              <circle cx={cursorX} cy="85" r="4.5" fill="#5B2333" stroke="#FCFAF2" strokeWidth="1.5" />

              <rect x={staffStart} y="132" width={staffWidth} height="32" rx="4" fill="#FFFFFF" stroke="#E2D7C3" strokeWidth="1" />
              <text x={staffStart + 8} y="146" fill="#5B2333" fontSize="8" fontWeight="bold">
                {dandaAngulas <= 12 ? sim.dhanusha.fingerPalmSpan : dandaAngulas <= 24 ? sim.dhanusha.forearm : dandaAngulas <= 48 ? sim.dhanusha.yardGaz : sim.dhanusha.humanBodyHeight}
              </text>
              <text x={staffStart + 8} y="157" fill="#6B5B52" fontSize="7">
                {dandaAngulas} Angula = {dandaHastas} Hasta = {dandaCm} cm ({dandaInches} in)
              </text>
            </svg>

            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-[#C9A227]/40 text-right shadow-xs">
              <span className="text-[10px] text-[#6B5B52] block uppercase font-bold">{sim.dhanusha.metricEquivalent}</span>
              <span className="font-mono font-bold text-sm text-[#B5651D]">{dandaCm} cm</span>
            </div>
          </div>

          <div className="bg-[#F7F3E8] p-3.5 rounded-xl border border-[#C9A227]/40 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <label htmlFor="danda-slider" className="text-xs font-bold text-[#5B2333] flex items-center gap-1.5">
                <Ruler className="w-3.5 h-3.5 text-[#B5651D]" />
                <span>{sim.dhanusha.slideAlongStaff}: <strong className="text-[#B5651D]">{dandaAngulas} Angula</strong></span>
              </label>
              <span className="text-[11px] font-mono text-[#6B5B52]">
                = <strong className="text-[#5B2333]">{dandaHastas} Hasta</strong> ({dandaFeet} ft)
              </span>
            </div>

            <input
              id="danda-slider"
              type="range"
              min="1"
              max="96"
              step="1"
              value={dandaAngulas}
              onChange={(e) => setDandaAngulas(Number(e.target.value))}
              className="w-full accent-[#B5651D] cursor-pointer h-2 bg-[#E2D7C3] rounded-lg"
            />

            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { label: sim.dhanusha.vitastiPreset, val: 12 },
                { label: sim.dhanusha.hastaPreset, val: 24 },
                { label: sim.dhanusha.gazPreset, val: 48 },
                { label: sim.dhanusha.dandaPreset, val: 96 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => setDandaAngulas(preset.val)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                    dandaAngulas === preset.val
                      ? 'bg-[#5B2333] text-white'
                      : 'bg-white border border-[#E2D7C3] text-[#555555] hover:bg-[#E4DFC8]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-[#E2D7C3] text-[11px] text-[#333333] font-mono">
              {sim.dhanusha.hierarchyFormula}
            </div>
          </div>
        </div>
      );
    }

    // -----------------------------------------------------------
    // 5. RAJJU (Sulba Sutra Knotted Rope)
    // -----------------------------------------------------------
    case 'rajju': {
      const a = activeTriple.a;
      const b = activeTriple.b;
      const c = activeTriple.c;
      const aSq = a * a;
      const bSq = b * b;
      const cSq = c * c;

      return (
        <div className="space-y-4 w-full">
          <div className="relative w-full h-56 bg-[#FCFAF2] rounded-xl border border-[#E2D7C3] overflow-hidden flex items-center justify-center p-2 shadow-inner">
            <svg viewBox="0 0 240 180" className="w-full h-full" fill="none">
              <rect width="240" height="180" fill="#F7F3E8" />
              <polygon points="50,145 180,145 50,55" fill="#FCFAF2" fillOpacity="0.8" stroke="#8C3F0D" strokeWidth="2.5" />
              <rect x="50" y="130" width="15" height="15" fill="none" stroke="#5B2333" strokeWidth="1.5" />
              <circle cx="57" cy="137" r="1.5" fill="#5B2333" />

              {[...Array(b + 1)].map((_, i) => (
                <circle key={`b-${i}`} cx={50 + i * (130 / b)} cy="145" r="3.5" fill="#B5651D" stroke="#FCFAF2" strokeWidth="1" />
              ))}

              {[...Array(a + 1)].map((_, i) => (
                <circle key={`a-${i}`} cx="50" cy={145 - i * (90 / a)} r="3.5" fill="#B5651D" stroke="#FCFAF2" strokeWidth="1" />
              ))}

              {[...Array(c + 1)].map((_, i) => (
                <circle key={`c-${i}`} cx={50 + i * (130 / c)} cy={55 + i * (90 / c)} r="3.5" fill="#C9A227" stroke="#5B2333" strokeWidth="1" />
              ))}

              <text x="115" y="160" textAnchor="middle" fill="#5B2333" fontSize="9" fontWeight="bold">{sim.rajju.base} (b = {b} {sim.rajju.knots})</text>
              <text x="32" y="100" textAnchor="end" fill="#5B2333" fontSize="9" fontWeight="bold">{sim.rajju.altitude} (a = {a})</text>
              <text x="125" y="90" fill="#8C3F0D" fontSize="9" fontWeight="bold">{sim.rajju.hypotenuse} (c = {c} {sim.rajju.knots})</text>
            </svg>

            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-[#C9A227]/40 text-right shadow-xs">
              <span className="text-[10px] text-[#6B5B52] block uppercase font-bold">{sim.rajju.totalKnotsInRope}</span>
              <span className="font-mono font-bold text-sm text-[#B5651D]">{activeTriple.knots} {sim.rajju.knots}</span>
            </div>
          </div>

          <div className="bg-[#F7F3E8] p-3.5 rounded-xl border border-[#C9A227]/40 space-y-3">
            <span className="text-xs font-bold text-[#5B2333] block">
              {sim.rajju.selectTriple}:
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {RAJJU_TRIPLES.map((tr, idx) => (
                <button
                  key={tr.name}
                  onClick={() => setRajjuTripleIndex(idx)}
                  className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                    rajjuTripleIndex === idx
                      ? 'bg-[#5B2333] text-white border-[#5B2333] shadow-xs'
                      : 'bg-white border-[#E2D7C3] text-[#333333] hover:bg-[#E4DFC8]'
                  }`}
                >
                  <div className="text-xs font-bold">{tr.name}</div>
                  <div className={`text-[10px] ${rajjuTripleIndex === idx ? 'text-[#C9A227]' : 'text-[#6B5B52]'}`}>
                    {tr.use}
                  </div>
                </button>
              ))}
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-[#E2D7C3] text-[11px] text-[#333333] font-mono space-y-1">
              <div className="flex items-center justify-between font-bold text-[#5B2333]">
                <span>{sim.rajju.sulbaTheorem}: a² + b² = c²</span>
                <span className="text-[#B5651D]">{aSq} + {bSq} = {cSq} ({aSq + bSq} = {cSq})</span>
              </div>
              <p className="text-[10px] text-[#6B5B52] font-sans">
                {sim.rajju.surveyorNote}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // -----------------------------------------------------------
    // 6. TARAZU / TULA YANTRA (Two-Pan Balance Scale)
    // -----------------------------------------------------------
    case 'tarazu': {
      const cx = 120;
      const fulcrumY = 45;
      const beamHalfLen = 70;
      const angleRad = (beamAngle * Math.PI) / 180;

      const leftPanX = cx - beamHalfLen * Math.cos(angleRad);
      const leftPanY = fulcrumY - beamHalfLen * Math.sin(angleRad);

      const rightPanX = cx + beamHalfLen * Math.cos(angleRad);
      const rightPanY = fulcrumY + beamHalfLen * Math.sin(angleRad);

      return (
        <div className="space-y-4 w-full">
          <div className="relative w-full h-56 bg-[#FCFAF2] rounded-xl border border-[#E2D7C3] overflow-hidden flex items-center justify-center p-2 shadow-inner">
            <svg viewBox="0 0 240 180" className="w-full h-full" fill="none">
              <rect width="240" height="180" fill="#F7F3E8" />
              <line x1={cx} y1="25" x2={cx} y2="150" stroke="#5B2333" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx={cx} cy="152" rx="45" ry="10" fill="#E2D7C3" stroke="#5B2333" strokeWidth="1.5" />

              <g transform={`rotate(${beamAngle} ${cx} ${fulcrumY})`}>
                <rect x={cx - beamHalfLen} y={fulcrumY - 3} width={beamHalfLen * 2} height="6" rx="2" fill="#D98236" stroke="#8C3F0D" strokeWidth="1.5" />
                <polygon points={`${cx},${fulcrumY - 20} ${cx - 2},${fulcrumY} ${cx + 2},${fulcrumY}`} fill="#B5651D" />
              </g>

              <circle cx={cx} cy={fulcrumY} r="7" fill="#C9A227" stroke="#5B2333" strokeWidth="2" />

              <line x1={leftPanX} y1={leftPanY} x2={leftPanX - 18} y2={leftPanY + 55} stroke="#8C3F0D" strokeWidth="1.2" />
              <line x1={leftPanX} y1={leftPanY} x2={leftPanX + 18} y2={leftPanY + 55} stroke="#8C3F0D" strokeWidth="1.2" />
              <path d={`M ${leftPanX - 22} ${leftPanY + 55} Q ${leftPanX} ${leftPanY + 70} ${leftPanX + 22} ${leftPanY + 55} Z`} fill="#C9A227" stroke="#8C3F0D" strokeWidth="1.5" />
              <text x={leftPanX} y={leftPanY + 80} textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">
                {leftWeightGrams.toFixed(1)}g ({(leftWeightGrams / 11.66).toFixed(1)} Tola)
              </text>

              <line x1={rightPanX} y1={rightPanY} x2={rightPanX - 18} y2={rightPanY + 55} stroke="#8C3F0D" strokeWidth="1.2" />
              <line x1={rightPanX} y1={rightPanY} x2={rightPanX + 18} y2={rightPanY + 55} stroke="#8C3F0D" strokeWidth="1.2" />
              <path d={`M ${rightPanX - 22} ${rightPanY + 55} Q ${rightPanX} ${rightPanY + 70} ${rightPanX + 22} ${rightPanY + 55} Z`} fill="#C9A227" stroke="#8C3F0D" strokeWidth="1.5" />
              <text x={rightPanX} y={rightPanY + 80} textAnchor="middle" fill="#5B2333" fontSize="8" fontWeight="bold">
                {rightWeightGrams.toFixed(1)}g ({(rightWeightGrams / 11.66).toFixed(1)} Tola)
              </text>
            </svg>

            <div className={`absolute top-2 right-2 px-2.5 py-1 rounded-lg border text-right shadow-xs ${
              Math.abs(weightDiff) < 0.05
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-amber-50 border-amber-300 text-amber-800'
            }`}>
              <span className="text-[10px] block uppercase font-bold">{sim.tarazu.torqueEquilibrium}</span>
              <span className="font-mono font-bold text-xs">
                {Math.abs(weightDiff) < 0.05 ? sim.tarazu.balanced : weightDiff > 0 ? sim.tarazu.rightHeavy : sim.tarazu.leftHeavy}
              </span>
            </div>
          </div>

          <div className="bg-[#F7F3E8] p-3.5 rounded-xl border border-[#C9A227]/40 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 bg-white rounded-lg border border-[#E2D7C3] space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#5B2333]">
                  <span>{sim.tarazu.leftPanWeights}:</span>
                  <span className="font-mono text-[#B5651D]">{leftWeightGrams.toFixed(2)} g</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {[
                    { label: '+1 Tola (11.66g)', g: 11.66 },
                    { label: '+1 Masha (0.97g)', g: 0.97 },
                    { label: '+1 Ratti (0.12g)', g: 0.12 },
                    { label: sim.tarazu.clear, g: -leftWeightGrams },
                  ].map((btn) => (
                    <button
                      key={btn.label}
                      onClick={() => setLeftWeightGrams((prev) => Math.max(0, prev + btn.g))}
                      className="px-2 py-1 bg-[#F7F3E8] hover:bg-[#E4DFC8] text-[10px] font-bold text-[#5B2333] rounded border border-[#C9A227]/40 cursor-pointer"
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-white rounded-lg border border-[#E2D7C3] space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#5B2333]">
                  <span>{sim.tarazu.rightPanItems}:</span>
                  <span className="font-mono text-[#B5651D]">{rightWeightGrams.toFixed(2)} g</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {[
                    { label: '+1 Tola (11.66g)', g: 11.66 },
                    { label: '+1 Masha (0.97g)', g: 0.97 },
                    { label: '+1 Ratti (0.12g)', g: 0.12 },
                    { label: sim.tarazu.clear, g: -rightWeightGrams },
                  ].map((btn) => (
                    <button
                      key={btn.label}
                      onClick={() => setRightWeightGrams((prev) => Math.max(0, prev + btn.g))}
                      className="px-2 py-1 bg-[#F7F3E8] hover:bg-[#E4DFC8] text-[10px] font-bold text-[#5B2333] rounded border border-[#C9A227]/40 cursor-pointer"
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-[#E2D7C3] text-[11px] text-[#333333] font-mono flex items-center justify-between">
              <span>{sim.tarazu.principleOfMoments}</span>
              <button
                onClick={() => {
                  setLeftWeightGrams(23.33);
                  setRightWeightGrams(23.33);
                }}
                className="text-[10px] px-2 py-0.5 rounded bg-[#B5651D] text-white font-sans font-bold cursor-pointer"
              >
                {sim.tarazu.resetBalance}
              </button>
            </div>
          </div>
        </div>
      );
    }

    // -----------------------------------------------------------
    // 7. YASTI YANTRA (Cross-Staff / Similar Triangles)
    // -----------------------------------------------------------
    case 'yasti': {
      return (
        <div className="space-y-4 w-full">
          <div className="relative w-full h-56 bg-[#FCFAF2] rounded-xl border border-[#E2D7C3] overflow-hidden flex items-center justify-center p-2 shadow-inner">
            <svg viewBox="0 0 240 180" className="w-full h-full" fill="none">
              <rect width="240" height="180" fill="#F7F3E8" />
              <line x1="20" y1="150" x2="220" y2="150" stroke="#8C3F0D" strokeWidth="2" />

              {/* Observer figure */}
              <circle cx="40" cy="115" r="5" fill="#5B2333" />
              <line x1="40" y1="120" x2="40" y2="150" stroke="#5B2333" strokeWidth="2" />

              {/* Cross Staff (Yasti) */}
              <line x1="40" y1="117" x2="80" y2="117" stroke="#B5651D" strokeWidth="3" strokeLinecap="round" />
              <line x1="75" y1={117 - (yastiCrossCm / 3)} x2="75" y2={117 + (yastiCrossCm / 3)} stroke="#C9A227" strokeWidth="3" strokeLinecap="round" />

              {/* Remote Target Tree/Temple */}
              <rect x="180" y={150 - Math.min(110, calculatedHeightM * 4)} width="16" height={Math.min(110, calculatedHeightM * 4)} fill="#B5651D" rx="2" />
              <polygon points={`188,${150 - Math.min(110, calculatedHeightM * 4) - 15} 170,${150 - Math.min(110, calculatedHeightM * 4)} 206,${150 - Math.min(110, calculatedHeightM * 4)}`} fill="#5B2333" />

              {/* Sight lines (Similar Triangles) */}
              <line x1="40" y1="117" x2="188" y2={150 - Math.min(110, calculatedHeightM * 4) - 15} stroke="#5B2333" strokeWidth="1.2" strokeDasharray="3 2" />
              <line x1="40" y1="117" x2="188" y2="150" stroke="#5B2333" strokeWidth="1.2" strokeDasharray="3 2" />
            </svg>

            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-[#C9A227]/40 text-right shadow-xs">
              <span className="text-[10px] text-[#6B5B52] block uppercase font-bold">{sim.yasti.targetHeight}</span>
              <span className="font-mono font-bold text-sm text-[#B5651D]">{calculatedHeightM.toFixed(2)} m</span>
            </div>
          </div>

          <div className="bg-[#F7F3E8] p-3.5 rounded-xl border border-[#C9A227]/40 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="yasti-dist" className="text-xs font-bold text-[#5B2333] block">
                  {sim.yasti.distanceToTarget}: <strong className="text-[#B5651D]">{yastiDistanceM} m</strong>
                </label>
                <input
                  id="yasti-dist"
                  type="range"
                  min="5"
                  max="50"
                  step="1"
                  value={yastiDistanceM}
                  onChange={(e) => setYastiDistanceM(Number(e.target.value))}
                  className="w-full accent-[#B5651D] cursor-pointer h-2 bg-[#E2D7C3] rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="yasti-cross" className="text-xs font-bold text-[#5B2333] block">
                  {sim.yasti.crossPieceHeight}: <strong className="text-[#B5651D]">{yastiCrossCm} cm</strong>
                </label>
                <input
                  id="yasti-cross"
                  type="range"
                  min="10"
                  max="70"
                  step="1"
                  value={yastiCrossCm}
                  onChange={(e) => setYastiCrossCm(Number(e.target.value))}
                  className="w-full accent-[#B5651D] cursor-pointer h-2 bg-[#E2D7C3] rounded-lg"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { label: 'Temple Gopuram (25m)', d: 25, h: 40 },
                { label: 'Palace Wall (15m)', d: 15, h: 30 },
                { label: 'Sacred Banyan Tree (35m)', d: 35, h: 50 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => {
                    setYastiDistanceM(preset.d);
                    setYastiCrossCm(preset.h);
                  }}
                  className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-white border border-[#E2D7C3] text-[#555555] hover:bg-[#E4DFC8] cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-[#E2D7C3] text-[11px] text-[#333333] font-mono">
              {sim.yasti.similarTriangles}: H = (D &times; h / d) + eyeHeight = ({yastiDistanceM} &times; {(yastiCrossCm / 100).toFixed(2)} / 1.0) + {eyeHeightM} = <strong className="text-[#B5651D]">{calculatedHeightM.toFixed(2)} m</strong>
            </div>
          </div>
        </div>
      );
    }

    // -----------------------------------------------------------
    // 8. GHATIKA YANTRA (Water Clock / Clepsydra)
    // -----------------------------------------------------------
    case 'ghatika': {
      const waterLevelY = 65;
      const innerWaterFillH = ghatikaFraction * 24;

      // 12-hour time readout (e.g. 6:00 AM to 6:24 AM for 1 Ghatika)
      const ghatikaTotalMinutes = 360 + (ghatikaSeconds / 60);
      const ghatikaHour24 = Math.floor(ghatikaTotalMinutes / 60);
      const ghatikaMin = Math.floor(ghatikaTotalMinutes % 60);
      const ghatikaHour12 = ghatikaHour24 % 12 === 0 ? 12 : ghatikaHour24 % 12;
      const ghatikaAmPm = ghatikaHour24 < 12 ? 'AM' : 'PM';
      const ghatika12HrTime = `${ghatikaHour12}:${ghatikaMin.toString().padStart(2, '0')} ${ghatikaAmPm}`;

      return (
        <div className="space-y-4 w-full">
          <div className="relative w-full h-56 bg-[#FCFAF2] rounded-xl border border-[#E2D7C3] overflow-hidden flex items-center justify-center p-2 shadow-inner">
            <svg viewBox="0 0 240 180" className="w-full h-full" fill="none">
              <rect width="240" height="180" fill="#F7F3E8" />

              {/* Large Basin (Kunda) with Water */}
              <ellipse cx="120" cy="140" rx="75" ry="25" fill="#E2D7C3" stroke="#8C3F0D" strokeWidth="2" />
              <path d="M 45 90 C 45 140 195 140 195 90 Z" fill="#D9E4EC" stroke="#8C3F0D" strokeWidth="2" />
              <ellipse cx="120" cy="90" rx="75" ry="16" fill="#BFD5E2" stroke="#8C3F0D" strokeWidth="1.5" />

              {/* Floating / Sinking Copper Bowl (Ghatika Patra) */}
              <g transform={`translate(0, ${ghatikaFraction * 30})`}>
                {/* Copper Bowl Outer Body */}
                <path d={`M 85 ${waterLevelY - 12} C 85 ${waterLevelY + 16} 155 ${waterLevelY + 16} 155 ${waterLevelY - 12} Z`} fill="#D98236" stroke="#8C3F0D" strokeWidth="2" />
                <ellipse cx="120" cy={waterLevelY - 12} rx="35" ry="8" fill="#B5651D" stroke="#8C3F0D" strokeWidth="1.5" />
                
                {/* Water Seeping inside bowl */}
                {innerWaterFillH > 0 && (
                  <ellipse cx="120" cy={waterLevelY - 12 + (12 - innerWaterFillH * 0.4)} rx={30 * (innerWaterFillH / 24)} ry={6 * (innerWaterFillH / 24)} fill="#A3C7D6" fillOpacity="0.85" />
                )}

                {/* Calibrated micro-hole (Chhidra) in bottom of copper bowl */}
                <circle cx="120" cy={waterLevelY + 16} r="2" fill="#5B2333" />
                {isGhatikaRunning && ghatikaFraction < 1 && (
                  <line x1="120" y1={waterLevelY + 16} x2="120" y2={waterLevelY + 28} stroke="#A3C7D6" strokeWidth="1.5" strokeDasharray="2 2" />
                )}
              </g>
            </svg>

            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-[#C9A227]/40 text-right shadow-xs">
              <span className="text-[10px] text-[#6B5B52] block uppercase font-bold">{sim.ghatika.liveWaterClock}</span>
              <div className="flex items-baseline justify-end gap-1.5">
                <span className="font-mono font-bold text-sm text-[#B5651D]">
                  {ghatika12HrTime}
                </span>
                <span className="text-[10px] font-mono text-[#6B5B52]">
                  ({Math.floor(ghatikaSeconds / 60).toString().padStart(2, '0')}:{(Math.floor(ghatikaSeconds % 60)).toString().padStart(2, '0')} / 24m)
                </span>
              </div>
            </div>

            <div className="absolute top-2 left-2 px-2.5 py-1 rounded-lg bg-white/90 border border-[#C9A227]/40 text-xs font-bold text-[#5B2333]">
              {ghatikaFraction >= 1
                ? sim.ghatika.sunkOneGhatika
                : isGhatikaRunning
                  ? sim.ghatika.fillingSinking
                  : sim.ghatika.bowlFloating}
            </div>
          </div>

          <div className="bg-[#F7F3E8] p-3.5 rounded-xl border border-[#C9A227]/40 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsGhatikaRunning(!isGhatikaRunning)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#5B2333] hover:bg-[#7A3345] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  {isGhatikaRunning ? <><Pause className="w-3.5 h-3.5" /> {sim.ghatika.pauseClock}</> : <><Play className="w-3.5 h-3.5" /> {sim.ghatika.startClock}</>}
                </button>
                <button
                  onClick={() => {
                    setIsGhatikaRunning(false);
                    setGhatikaSeconds(0);
                  }}
                  className="p-1.5 rounded-lg bg-white hover:bg-[#E4DFC8] border border-[#E2D7C3] text-[#5B2333] cursor-pointer"
                  title="Reset clock to empty"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#555555]">
                <span>{sim.ghatika.drainSpeed}:</span>
                {[
                  { spd: 1, label: '1x (Normal)' },
                  { spd: 10, label: '10x' },
                  { spd: 30, label: '30x' },
                  { spd: 60, label: '60x' },
                ].map(({ spd, label }) => (
                  <button
                    key={spd}
                    onClick={() => setGhatikaSpeed(spd)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-colors ${
                      ghatikaSpeed === spd
                        ? 'bg-[#B5651D] text-white shadow-xs'
                        : 'bg-white border border-[#E2D7C3] text-[#555555] hover:bg-[#E4DFC8]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-[#E2D7C3] text-[11px] text-[#333333] font-mono flex items-center justify-between">
              <span>{sim.ghatika.physicsSub}</span>
              <span className="text-[#B5651D] font-bold">1 Ghatika ≈ 24 Minutes = 1,440 Seconds</span>
            </div>
          </div>
        </div>
      );
    }

    // -----------------------------------------------------------
    // 9. KUDAVA / PRASTHA VOLUME STATE
    // -----------------------------------------------------------
    case 'kudava': {
      return (
        <div className="space-y-4 w-full">
          <div className="relative w-full h-56 bg-[#FCFAF2] rounded-xl border border-[#E2D7C3] overflow-hidden flex items-center justify-center p-2 shadow-inner">
            <svg viewBox="0 0 240 180" className="w-full h-full" fill="none">
              <rect width="240" height="180" fill="#F7F3E8" />

              {/* 4 Standard Measuring Vessels on Table */}
              <line x1="15" y1="150" x2="225" y2="150" stroke="#8C3F0D" strokeWidth="2" />

              {/* Vessel 1: 1 Kudava (0.25 L) */}
              <rect x="25" y="115" width="25" height="35" rx="2" fill="#EFE8D3" stroke="#8C3F0D" strokeWidth="1.5" />
              <rect x="25" y="115 + 10" width="25" height={Math.min(25, (kudavaCount / 1) * 25)} fill="#C9A227" fillOpacity="0.6" rx="1" />
              <text x="37" y="162" textAnchor="middle" fill="#5B2333" fontSize="7" fontWeight="bold">Kudava</text>
              <text x="37" y="170" textAnchor="middle" fill="#6B5B52" fontSize="6">0.25 L</text>

              {/* Vessel 2: 1 Prastha (1.0 L = 4 Kudavas) */}
              <rect x="65" y="95" width="38" height="55" rx="3" fill="#EFE8D3" stroke="#8C3F0D" strokeWidth="1.5" />
              <rect x="65" y="95 + 10" width="38" height={Math.min(45, (kudavaCount / 4) * 45)} fill="#C9A227" fillOpacity="0.6" rx="2" />
              <text x="84" y="162" textAnchor="middle" fill="#5B2333" fontSize="7" fontWeight="bold">Prastha</text>
              <text x="84" y="170" textAnchor="middle" fill="#6B5B52" fontSize="6">1.0 L (4 Kud)</text>

              {/* Vessel 3: 1 Adhaka (4.0 L = 16 Kudavas) */}
              <rect x="120" y="70" width="48" height="80" rx="4" fill="#EFE8D3" stroke="#8C3F0D" strokeWidth="2" />
              <rect x="120" y="70 + 10" width="48" height={Math.min(70, (kudavaCount / 16) * 70)} fill="#C9A227" fillOpacity="0.6" rx="2" />
              <text x="144" y="162" textAnchor="middle" fill="#5B2333" fontSize="7" fontWeight="bold">Adhaka</text>
              <text x="144" y="170" textAnchor="middle" fill="#6B5B52" fontSize="6">4.0 L (4 Pras)</text>

              {/* Vessel 4: 1 Drona (16.0 L = 64 Kudavas) */}
              <rect x="180" y="50" width="48" height="100" rx="5" fill="#EFE8D3" stroke="#8C3F0D" strokeWidth="2" />
              <rect x="180" y="50 + 10" width="48" height={Math.min(90, (kudavaCount / 64) * 90)} fill="#C9A227" fillOpacity="0.6" rx="2" />
              <text x="204" y="162" textAnchor="middle" fill="#5B2333" fontSize="7" fontWeight="bold">Drona</text>
              <text x="204" y="170" textAnchor="middle" fill="#6B5B52" fontSize="6">16.0 L (4 Adh)</text>
            </svg>

            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-[#C9A227]/40 text-right shadow-xs">
              <span className="text-[10px] text-[#6B5B52] block uppercase font-bold">{sim.kudava.volumetricHierarchy}</span>
              <span className="font-mono font-bold text-sm text-[#B5651D]">{totalVolumeLiters.toFixed(2)} {sim.kudava.liters}</span>
            </div>
          </div>

          <div className="bg-[#F7F3E8] p-3.5 rounded-xl border border-[#C9A227]/40 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <label htmlFor="kudava-slider" className="text-xs font-bold text-[#5B2333] block">
                {sim.kudava.selectKudavaPortions}: <strong className="text-[#B5651D]">{kudavaCount} Kudavas</strong> ({totalVolumeLiters.toFixed(2)} L)
              </label>
              <span className="text-[11px] font-mono text-[#6B5B52]">
                = {prasthaFilled} Prastha + {kudavaRem} Kudava
              </span>
            </div>

            <input
              id="kudava-slider"
              type="range"
              min="1"
              max="64"
              step="1"
              value={kudavaCount}
              onChange={(e) => setKudavaCount(Number(e.target.value))}
              className="w-full accent-[#B5651D] cursor-pointer h-2 bg-[#E2D7C3] rounded-lg"
            />

            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { label: '1 Kudava (1 Cup / 0.25L)', val: 1 },
                { label: '1 Prastha (1 Jug / 1.0L)', val: 4 },
                { label: '1 Adhaka (4.0L)', val: 16 },
                { label: '1 Drona (16.0L)', val: 64 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => setKudavaCount(preset.val)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                    kudavaCount === preset.val
                      ? 'bg-[#5B2333] text-white'
                      : 'bg-white border border-[#E2D7C3] text-[#555555] hover:bg-[#E4DFC8]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-[#E2D7C3] text-[11px] text-[#333333] font-mono">
              {sim.kudava.binaryRatio}
            </div>
          </div>
        </div>
      );
    }

    default:
      return null;
  }
};
