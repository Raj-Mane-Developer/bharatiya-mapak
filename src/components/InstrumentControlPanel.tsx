import React, { useMemo, useState } from 'react';
import { RotateCcw, SlidersHorizontal, Sun, Compass, Gauge, CircleDot } from 'lucide-react';
import { InteractiveInstrumentDemo } from './InteractiveInstrumentDemo';
import { UniversalInstrumentLab } from './UniversalInstrumentLab';

interface Props { id: string; name: string; }

const legacyInteractive = new Set([
  'ghatika_yantra','shanku_yantra','tarazu_tula','dhanusha_danda','rajju','nalika_yantra','kudava_prastha_patra','chakra_yantra','yasti_yantra'
]);

export const InstrumentControlPanel: React.FC<Props> = ({ id, name }) => {
  if (legacyInteractive.has(id)) {
    const typeMap: Record<string, any> = {
      ghatika_yantra:'ghatika', shanku_yantra:'shanku', tarazu_tula:'tarazu', dhanusha_danda:'dhanusha', rajju:'rajju',
      nalika_yantra:'nalika', kudava_prastha_patra:'kudava', chakra_yantra:'chakra', yasti_yantra:'yasti'
    };
    return <div className="rounded-2xl border border-[#C9A227]/50 bg-[#FFF9EA] p-4 sm:p-5 shadow-inner">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div><div className="text-xs uppercase tracking-widest font-black text-[#8C3F0D]">Test / Control (Interactive)</div><div className="text-[11px] text-[#6B5B52]">Adjust the controls and observe the measurement model.</div></div>
        <SlidersHorizontal className="w-5 h-5 text-[#B5651D]" />
      </div>
      <InteractiveInstrumentDemo type={typeMap[id]} />
    </div>;
  }

  return <GenericControl id={id} name={name} />;
};

const GenericControl: React.FC<Props> = ({ id, name }) => {
  return <UniversalInstrumentLab id={id} name={name} />;
};
