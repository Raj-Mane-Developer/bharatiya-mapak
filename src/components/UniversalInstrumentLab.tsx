import React, { useMemo, useState } from 'react';
import { AccurateInstrument2D } from './AccurateInstrument2D';
import { CircleDot, Compass, RotateCcw, Sun, Gauge, Globe2, Navigation, Clock3 } from 'lucide-react';

type Props = { id: string; name: string };

type ModelConfig = {
  diagram: string;
  label: string;
  min: number;
  max: number;
  step: number;
  unit: string;
  initial: number;
  icon: React.ReactNode;
  read: (v: number) => { primary: string; secondary: string; detail: string };
  secondary?: {
    label: string;
    min: number;
    max: number;
    step: number;
    initial: number;
    unit: string;
    read: (v: number, primary: number) => string;
  };
};

const r2 = (n: number) => Number(n.toFixed(2));
const normalize360 = (n: number) => ((n % 360) + 360) % 360;

const MODELS: Record<string, ModelConfig> = {
  samrat_yantra: {
    diagram: 'samrat', label: 'Solar time', min: 6, max: 18, step: 0.25, unit: 'h', initial: 12, icon: <Sun className="w-4 h-4" />,
    read: v => { const h = Math.floor(v); const m = Math.round((v - h) * 60); const hourAngle = (v - 12) * 15; const altitude = Math.max(0, r2(75 * Math.cos((hourAngle * Math.PI) / 180))); return { primary: `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')} local solar time`, secondary: `Hour angle ${r2(hourAngle)}°`, detail: `Illustrative solar altitude ≈ ${altitude}°. Civil clock time needs date, longitude and equation-of-time corrections.` }; }
  },
  ram_yantra: {
    diagram: 'ram', label: 'Altitude', min: 0, max: 90, step: 1, unit: '°', initial: 45, icon: <Gauge className="w-4 h-4" />,
    read: v => ({ primary: `Altitude ${r2(v)}°`, secondary: `Zenith distance ${r2(90-v)}°`, detail: `The object is ${v < 20 ? 'close to the horizon' : v > 70 ? 'high in the sky' : 'at an intermediate elevation'}.` }),
    secondary: { label: 'Azimuth', min: 0, max: 360, step: 1, initial: 90, unit: '°', read: v => `Azimuth ${r2(normalize360(v))}°` }
  },
  jai_prakash_yantra: {
    diagram: 'jaiprakash', label: 'Declination', min: -90, max: 90, step: 1, unit: '°', initial: 20, icon: <Globe2 className="w-4 h-4" />,
    read: v => ({ primary: `Declination ${r2(v)}°`, secondary: `Angular distance from celestial equator ${r2(Math.abs(v))}°`, detail: `The hemispherical projection is interpreted using the selected celestial coordinate system.` }),
    secondary: { label: 'Hour angle', min: -180, max: 180, step: 1, initial: 0, unit: '°', read: v => `Hour angle ${r2(v)}°` }
  },
  digamsa_yantra: {
    diagram: 'digamsa', label: 'Solar azimuth', min: 0, max: 360, step: 1, unit: '°', initial: 90, icon: <Compass className="w-4 h-4" />,
    read: v => { const a = normalize360(v); const sector = a < 22.5 || a >= 337.5 ? 'North' : a < 67.5 ? 'North-East' : a < 112.5 ? 'East' : a < 157.5 ? 'South-East' : a < 202.5 ? 'South' : a < 247.5 ? 'South-West' : a < 292.5 ? 'West' : 'North-West'; return { primary: `Azimuth ${r2(a)}°`, secondary: sector, detail: 'Observed sunrise/sunset azimuth also depends on horizon elevation and atmospheric refraction.' }; }
  },
  nadivalaya_yantra: {
    diagram: 'nadivalaya', label: 'Solar hour angle', min: -90, max: 90, step: 1, unit: '°', initial: 0, icon: <Clock3 className="w-4 h-4" />,
    read: v => ({ primary: `Hour angle ${r2(v)}°`, secondary: v === 0 ? 'Local solar noon' : v < 0 ? 'Before solar noon' : 'After solar noon', detail: 'The equinoctial dial indicates solar-time relationships; it is not an uncorrected civil clock.' })
  },
  kapala_yantra: {
    diagram: 'kapala', label: 'Angular position', min: 0, max: 180, step: 1, unit: '°', initial: 60, icon: <CircleDot className="w-4 h-4" />,
    read: v => ({ primary: `Coordinate ${r2(v)}°`, secondary: `Complement ${r2(90-v)}°`, detail: 'Read angular coordinates from the instrument’s own graduated reference.' })
  },
  rashivalaya_yantra: {
    diagram: 'rashivalaya', label: 'Ecliptic longitude', min: 0, max: 360, step: 1, unit: '°', initial: 120, icon: <Globe2 className="w-4 h-4" />,
    read: v => { const a = normalize360(v); const signs = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces']; const index = Math.floor(a / 30); return { primary: `${r2(a)}° ecliptic longitude`, secondary: `${signs[index]} sector`, detail: `Position within sector ≈ ${r2(a % 30)}°. Historical graduation layouts varied by instrument and tradition.` }; }
  },
  krantivritta_yantra: {
    diagram: 'krantivritta', label: 'Ecliptic longitude', min: 0, max: 360, step: 1, unit: '°', initial: 90, icon: <Globe2 className="w-4 h-4" />,
    read: v => ({ primary: `Longitude ${r2(normalize360(v))}°`, secondary: `Quadrant ${Math.floor(normalize360(v) / 90) + 1}`, detail: 'The ecliptic coordinate is read relative to the instrument’s reference circle.' }),
    secondary: { label: 'Latitude', min: -90, max: 90, step: 1, initial: 0, unit: '°', read: v => `Ecliptic latitude ${r2(v)}°` }
  },
  sasthamsa_yantra: {
    diagram: 'sasthamsa', label: 'Meridian altitude', min: 0, max: 90, step: 1, unit: '°', initial: 55, icon: <Gauge className="w-4 h-4" />,
    read: v => ({ primary: `Meridian altitude ${r2(v)}°`, secondary: `Zenith distance ${r2(90-v)}°`, detail: 'Meridian observations can be combined with known latitude and declination relationships.' })
  },
  unnathamsa_yantra: {
    diagram: 'unnathamsa', label: 'Target altitude', min: 0, max: 90, step: 1, unit: '°', initial: 42, icon: <Gauge className="w-4 h-4" />,
    read: v => ({ primary: `Altitude ${r2(v)}°`, secondary: `Zenith distance ${r2(90-v)}°`, detail: 'Leveling, sighting alignment and atmospheric refraction affect practical accuracy.' })
  },
  dakshinottara_bhitti_yantra: {
    diagram: 'dakshinottara', label: 'Solar declination', min: -23.5, max: 23.5, step: 0.1, unit: '°', initial: 0, icon: <Sun className="w-4 h-4" />,
    read: v => ({ primary: `Declination ${r2(v)}°`, secondary: `Equinoctial offset ${r2(Math.abs(v))}°`, detail: 'At meridian passage, solar altitude is related to latitude and solar declination; this is an educational model.' }),
    secondary: { label: 'Observer latitude', min: -90, max: 90, step: 1, initial: 20, unit: '°', read: v => `Observer latitude ${r2(v)}°` }
  },
  yantra_raj: {
    diagram: 'yantraraj', label: 'Observation angle', min: 0, max: 360, step: 1, unit: '°', initial: 45, icon: <Navigation className="w-4 h-4" />,
    read: v => ({ primary: `Reading ${r2(normalize360(v))}°`, secondary: `Scale position ${r2(normalize360(v) / 3.6)}%`, detail: 'Astrolabe-type coordinate readings depend on the selected reference system and historical design.' }),
    secondary: { label: 'Altitude', min: 0, max: 90, step: 1, initial: 45, unit: '°', read: v => `Altitude ${r2(v)}°` }
  }
};

export const UniversalInstrumentLab: React.FC<Props> = ({ id, name }) => {
  const config = MODELS[id] || MODELS.yantra_raj;
  const [value, setValue] = useState(config.initial);
  const [secondary, setSecondary] = useState(config.secondary?.initial ?? 0);
  const output = config.read(value);
  const secondaryText = config.secondary ? config.secondary.read(secondary, value) : output.secondary;

  const reset = () => { setValue(config.initial); setSecondary(config.secondary?.initial ?? 0); };
  const diagram = useMemo(() => config.diagram, [config.diagram]);

  return <div className="rounded-2xl border border-[#C9A227]/50 bg-[#FFF9EA] p-4 sm:p-5 shadow-inner">
    <div className="flex flex-col xl:flex-row xl:items-start gap-4">
      <div className="xl:w-[42%] rounded-xl overflow-hidden border border-[#E2D7C3] bg-[#FCFAF2]">
        <AccurateInstrument2D type={diagram} />
        <div className="px-3 py-2 text-[10px] text-[#6B5B52] border-t border-[#E2D7C3] text-center">Interactive educational model — not a physical-scale reconstruction.</div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div><div className="text-xs uppercase tracking-widest font-black text-[#8C3F0D]">Test / Control · Interactive Model</div><div className="text-[11px] text-[#6B5B52] mt-1">Adjust the instrument’s main observation and see the calculated reading update live.</div></div>
          <button onClick={reset} className="p-2 rounded-lg border border-[#E2D7C3] bg-white hover:bg-[#F7F3E8] text-[#5B2333]" title="Reset controls"><RotateCcw className="w-4 h-4"/></button>
        </div>
        <div className="space-y-4">
          <Control label={config.label} icon={config.icon} value={value} min={config.min} max={config.max} step={config.step} unit={config.unit} onChange={setValue}/>
          {config.secondary && <Control label={config.secondary.label} icon={<CircleDot className="w-4 h-4"/>} value={secondary} min={config.secondary.min} max={config.secondary.max} step={config.secondary.step} unit={config.secondary.unit} onChange={setSecondary}/>} 
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Readout title="LIVE READING" value={output.primary}/>
            <Readout title={config.secondary ? config.secondary.label.toUpperCase() : 'INTERPRETATION'} value={secondaryText}/>
            <Readout title="MODEL NOTE" value={output.detail}/>
          </div>
          <div className="rounded-xl border border-[#E2D7C3] bg-white px-3 py-2.5 text-[11px] text-[#5B2333]">
            <strong>{name}</strong> · This control is a simplified educational model. Historical instruments varied in construction, calibration and observing practice.
          </div>
        </div>
      </div>
    </div>
  </div>;
};

function Control({label, icon, value, min, max, step, unit, onChange}:{label:string;icon:React.ReactNode;value:number;min:number;max:number;step:number;unit:string;onChange:(v:number)=>void}){
  const decimals = step < 1 ? 2 : 0;
  return <div className="bg-[#F7F3E8] p-3.5 rounded-xl border border-[#C9A227]/40">
    <div className="flex items-center justify-between text-xs font-bold text-[#5B2333] mb-2"><span className="flex items-center gap-2">{icon}{label}</span><span>{value.toFixed(decimals)} {unit}</span></div>
    <input aria-label={label} type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))} className="w-full accent-[#B5651D] cursor-pointer h-2 bg-[#E2D7C3] rounded-lg"/>
    <div className="flex justify-between text-[9px] text-[#7A6658] mt-1"><span>{min} {unit}</span><span>{max} {unit}</span></div>
  </div>;
}

function Readout({title,value}:{title:string;value:string}){
  return <div className="rounded-lg bg-white border border-[#E2D7C3] p-3 min-h-[76px]"><div className="text-[10px] uppercase tracking-wider text-[#8C3F0D] font-bold">{title}</div><div className="text-sm font-bold text-[#5B2333] mt-1 leading-snug">{value}</div></div>;
}
