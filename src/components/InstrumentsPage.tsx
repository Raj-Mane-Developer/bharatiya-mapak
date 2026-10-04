import React, { useMemo, useState } from 'react';
import { INSTRUMENTS_DATA } from '../data/instrumentsData';
import { ExplanationContent, ExplanationModal } from './ExplanationModal';
import { InstrumentControlPanel } from './InstrumentControlPanel';
import { useLanguage } from '../i18n/LanguageContext';
import { BookOpen } from 'lucide-react';

interface InstrumentsPageProps { onOpenSources: () => void; }

const explanationFor = (id:string, name:string, howItWorks:string, principle:string, accuracyNote:string):ExplanationContent => {
  const map:Record<string,Partial<ExplanationContent>> = {
    ghatika_yantra:{operation:'Place the bowl in water and observe the calibrated sinking/filling cycle. For a demonstration, use the interactive control to run the cycle faster than real time.',reading:'The elapsed interval is inferred from the calibrated water-flow cycle. Real accuracy depends on the vessel, orifice, water level, temperature and calibration.'},
    shanku_yantra:{operation:'Place the gnomon on a level surface, note the shadow tip and compare it with the marked scale. A fixed reference orientation is needed for a sundial.',reading:'Use gnomon height H and shadow length L. Solar altitude satisfies tan(theta)=H/L. Civil clock time requires date, longitude and equation-of-time corrections.'},
    tarazu_tula:{operation:'Place the unknown object in one pan and standard masses in the other. Add or remove masses until the beam is level.',reading:'For an equal-arm balance, equilibrium gives m1=m2. For unequal arms use m1 L1 = m2 L2.'},
    dhanusha_danda:{operation:'Align the staff with the distance being measured and compare its graduations with the endpoints. Keep the reference standard fixed.',reading:'Read the marked divisions directly. Traditional length units varied by period and region, so one universal ancient-to-SI conversion should not be assumed.'},
    rajju:{operation:'Stretch the rope taut between marked points. For a right angle, arrange a 3:4:5 or other verified Pythagorean triple.',reading:'Check a²+b²=c². For 3,4,5: 9+16=25, giving a right angle.'},
    nalika_yantra:{operation:'Sight a target through the tube and align the line of sight with the target. Read the associated elevation or azimuth scale.',reading:'The key reading is angular position. Precision is limited by graduation, alignment, sighting and observing conditions.'},
    kudava_prastha_patra:{operation:'Fill the vessel to its defined brim or calibration mark. For dry goods, level the surface without changing the intended packing procedure.',reading:'Nested capacity ratios occur in classical metrology, but the physical capacity of named vessels varied by period and region.'},
    chakra_yantra:{operation:'Set the instrument to its reference orientation, align the sighting arm and read the circular graduation.',reading:'Read degrees from the scale and interpolate only as far as the graduation supports.'},
    yasti_yantra:{operation:'Hold the staff at a known distance and adjust the cross-piece until the target is sighted according to the chosen method.',reading:'Use similar triangles: H/D = h/d for corresponding target and staff geometry.'},
    samrat_yantra:{operation:'Use the fixed meridian-aligned gnomon and read the shadow edge against the graduated scale.',reading:'Read the hour-angle/time indication from the scale. Civil clock time requires longitude, date and equation-of-time corrections.'},
    ram_yantra:{operation:'Use the central reference and sight the target against the altitude and azimuth graduations.',reading:'Record altitude above the horizon and azimuth from the selected reference direction.'},
    jai_prakash_yantra:{operation:'Use the graduated hemispherical bowl to locate the projected or shadowed celestial position and read the coordinate grid.',reading:'Interpret the position using the instrument’s coordinate system; precision depends on alignment and graduation.'},
    digamsa_yantra:{operation:'Use the central reference and horizontal markings to observe the Sun’s direction and track azimuth.',reading:'Read horizontal angle/azimuth from the reference direction; local horizon and atmospheric refraction affect observations.'},
    nadivalaya_yantra:{operation:'Observe the shadow on the appropriate north- or south-facing circular plate and read its graduated scale.',reading:'The dial provides solar-time information tied to equinoctial geometry and should not be treated as an uncorrected civil clock.'},
    kapala_yantra:{operation:'Locate the relevant shadow or sighting position on the hemispherical surface and interpret it against the engraved angular coordinates.',reading:'Read angular coordinates from the instrument’s own scale; historical versions differed in construction and graduation.'},
    rashivalaya_yantra:{operation:'Use the zodiac-oriented instrument for the relevant ecliptic sector, align the sighting direction and read the angular scale.',reading:'The relevant quantities are expressed in the ecliptic coordinate system; exact scale layout is site-specific.'},
    krantivritta_yantra:{operation:'Align the reference direction with the celestial target and read the angular coordinate relative to the ecliptic.',reading:'Read only to the instrument’s graduation and account for alignment and atmospheric limitations.'},
    sasthamsa_yantra:{operation:'Observe a celestial body during meridian transit and read its angular position from the graduated arc.',reading:'Meridian altitude and zenith-distance relationships can be used to derive celestial quantities when the reference geometry is known.'},
    unnathamsa_yantra:{operation:'Aim the sighting line at the celestial body and read altitude from the vertical graduated arc.',reading:'Altitude is the angle above the local horizon. Leveling, alignment and atmospheric refraction affect precision.'},
    dakshinottara_bhitti_yantra:{operation:'Observe the Sun at local meridian passage and read its position on the north-south oriented graduated wall.',reading:'Meridian altitude is related to solar declination and observer latitude through spherical astronomy.'},
    yantra_raj:{operation:'Set the relevant reference ring or scale, sight the celestial object and read the corresponding angular coordinate.',reading:'Astrolabe-type calculations depend on the selected coordinate system and reference; historical designs vary.'},
  };
  const extra = map[id] || {};
  return { title:name, operation:extra.operation || `Use the instrument as shown in the schematic. ${howItWorks}`, principle, reading:extra.reading || 'Read only to the resolution supported by the instrument and its calibration.', limitations:accuracyNote };
};

const typeMap:Record<string,string> = {
  ghatika_yantra:'ghatika', shanku_yantra:'shanku', tarazu_tula:'tarazu', dhanusha_danda:'dhanusha', rajju:'rajju', nalika_yantra:'nalika',
  kudava_prastha_patra:'kudava', chakra_yantra:'chakra', yasti_yantra:'yasti', samrat_yantra:'samrat', ram_yantra:'ram', jai_prakash_yantra:'jaiprakash',
  digamsa_yantra:'digamsa', nadivalaya_yantra:'nadivalaya', kapala_yantra:'kapala', rashivalaya_yantra:'rashivalaya', krantivritta_yantra:'krantivritta',
  sasthamsa_yantra:'sasthamsa', unnathamsa_yantra:'unnathamsa', dakshinottara_bhitti_yantra:'dakshinottara', yantra_raj:'yantraraj'
};

export const InstrumentsPage: React.FC<InstrumentsPageProps> = ({ onOpenSources }) => {
  const { getLocalizedInstrument } = useLanguage();
  const [explanation, setExplanation] = useState<ExplanationContent | null>(null);

  const instruments = useMemo(
    () => INSTRUMENTS_DATA.map((instrument) => getLocalizedInstrument(instrument)),
    [getLocalizedInstrument]
  );

  return (
    <div className="yantra-page mapak-yantra-page animate-fade-in">
      {/* A compact page introduction replaces the old searchable thumbnail library. */}
      <section className="mapak-yantra-intro">
        <div>
          <div className="mapak-kicker">Ancient Measurement · Observation · Physics</div>
          <h1>Physics Yantras <span>प्राचीन यन्त्र</span></h1>
          <p>
            Explore the instruments as individual laboratory stations. Each section pairs a technical
            model with its operating principle, physics, historical context and an interactive test.
          </p>
        </div>
        <div className="mapak-intro-badge">
          <strong>{instruments.length}</strong>
          <span>interactive<br />instruments</span>
        </div>
      </section>

      <section className="mapak-yantra-stack" aria-label="Physics Yantra laboratory">
        {instruments.map((instrument, index) => {
          const diagramType = typeMap[instrument.id] || instrument.diagramType;

          return (
            <article key={instrument.id} className="mapak-yantra-card">
              <div className="mapak-yantra-card-top">
                <span className="mapak-index">YANTRA {String(index + 1).padStart(2, '0')}</span>
                <span className="mapak-category">{instrument.category}</span>
              </div>

              <div className="mapak-yantra-grid">
                {/* Left: interactive laboratory station */}
                <div className="mapak-lab-column">
                  <div className="mapak-lab-heading">
                    <div>
                      <span>✣ Interactive Physics Lab</span>
                      <small>Adjust the controls and observe the measurement model.</small>
                    </div>
                    <span className="mapak-blueprint-label">Technical model</span>
                  </div>

                  <div className="mapak-lab-shell">
                    <InstrumentControlPanel id={instrument.id} name={instrument.name} />
                  </div>
                </div>

                {/* Right: instrument study information */}
                <div className="mapak-info-column">
                  <div className="mapak-title-tags">
                    <span className="mapak-sanskrit">{instrument.devanagari}</span>
                    <span>{instrument.category}</span>
                  </div>

                  <h2>{instrument.name}</h2>
                  <p className="mapak-subtitle">{instrument.simpleEnglish}</p>

                  <p className="mapak-description">{instrument.plainExplanation}</p>

                  <div className="mapak-explanation-box">
                    <div>
                      <strong>How it works:</strong>
                      <span>{instrument.howItWorks}</span>
                    </div>
                    <div className="mapak-divider" />
                    <div>
                      <strong>⚛ Physics Principle:</strong>
                      <span>{instrument.physicalPrinciple}</span>
                    </div>
                  </div>

                  <div className="mapak-meta-row">
                    <div className="mapak-history">
                      <BookOpen className="w-4 h-4" />
                      <span>{instrument.eraAndText}</span>
                    </div>
                    <div className="mapak-modern">
                      <small>Modern equivalent</small>
                      <strong>{instrument.modernEquivalent}</strong>
                    </div>
                  </div>

                  <div className="mapak-action-row">
                    <button
                      onClick={() =>
                        setExplanation(
                          explanationFor(
                            instrument.id,
                            instrument.name,
                            instrument.howItWorks,
                            instrument.physicalPrinciple,
                            instrument.accuracyNote
                          )
                        )
                      }
                      className="mapak-how-button"
                    >
                      <BookOpen className="w-4 h-4" />
                      How to operate & read it
                    </button>
                    <div className="mapak-limitations">
                      <strong>Accuracy note:</strong> {instrument.accuracyNote}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <button onClick={onOpenSources} className="mapak-sources-button">
        <BookOpen className="w-4 h-4" />
        View historical sources & notes
      </button>

      <ExplanationModal content={explanation} onClose={() => setExplanation(null)} />
    </div>
  );
};

