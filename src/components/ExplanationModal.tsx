import React from 'react';
import { X, BookOpen, Wrench, Atom, AlertTriangle } from 'lucide-react';

export interface ExplanationContent {
  title: string;
  operation: string;
  principle: string;
  reading: string;
  limitations: string;
}

export const ExplanationModal: React.FC<{content: ExplanationContent|null; onClose:()=>void}> = ({content,onClose}) => {
  if (!content) return null;
  return <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
    <div className="w-full max-w-2xl max-h-[90vh] overflow-auto bg-[#FCFAF2] rounded-2xl border-2 border-[#C9A227]/50 shadow-2xl" onClick={e=>e.stopPropagation()}>
      <div className="sticky top-0 bg-[#5B2333] text-white px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3"><BookOpen className="text-[#C9A227]"/><div><p className="text-[10px] uppercase tracking-[0.18em] text-[#E6C75A]">Model explanation</p><h2 className="font-serif text-xl font-bold">{content.title}</h2></div></div>
        <button onClick={onClose} aria-label="Close explanation" className="p-2 rounded-lg hover:bg-white/10"><X/></button>
      </div>
      <div className="p-5 sm:p-7 grid gap-4">
        <section className="rounded-xl border border-[#E2D7C3] bg-white p-4"><div className="flex gap-2 items-center text-[#5B2333] font-bold"><Wrench size={17}/>How to operate it</div><p className="mt-2 text-sm leading-6 text-[#3d3530]">{content.operation}</p></section>
        <section className="rounded-xl border border-[#E2D7C3] bg-white p-4"><div className="flex gap-2 items-center text-[#5B2333] font-bold"><Atom size={17}/>How it works</div><p className="mt-2 text-sm leading-6 text-[#3d3530]">{content.principle}</p></section>
        <section className="rounded-xl border border-[#E2D7C3] bg-white p-4"><div className="flex gap-2 items-center text-[#5B2333] font-bold"><BookOpen size={17}/>How to read / calculate</div><p className="mt-2 text-sm leading-6 text-[#3d3530]">{content.reading}</p></section>
        <section className="rounded-xl border border-[#E2D7C3] bg-[#F7F3E8] p-4"><div className="flex gap-2 items-center text-[#8C3F0D] font-bold"><AlertTriangle size={17}/>Accuracy & limitations</div><p className="mt-2 text-sm leading-6 text-[#3d3530]">{content.limitations}</p></section>
      </div>
    </div>
  </div>;
};
