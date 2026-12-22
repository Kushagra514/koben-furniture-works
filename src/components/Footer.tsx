import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F6F7F5] border-t border-[#DCE0DA] py-14 text-sm text-[#525A54] no-print">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#DCE0DA]">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-lg font-semibold tracking-[-0.03em] text-[#1A1F1C]">
              Koben Furniture Works
            </p>
            <p className="text-sm leading-relaxed max-w-[38ch]">
              Repairable solid-timber and architectural steel furniture designed in Copenhagen and milled in Jutland.
            </p>
            <p className="text-xs text-[#525A54]">
              Bredgade 45, 1260 København K, Denmark
            </p>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <p className="font-medium text-[#1A1F1C]">Showrooms & workshops</p>
            <ul className="space-y-1.5 text-xs">
              <li>Copenhagen Flagship — Tue to Sat, 10:00–18:00</li>
              <li>Aarhus Joinery Mill — By appointment</li>
              <li>Zurich Contract Studio — Talstrasse 82</li>
              <li>London Clerkenwell Viewing Room</li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <p className="font-medium text-[#1A1F1C]">Collection</p>
            <ul className="space-y-1.5 text-xs">
              <li><a href="#rooms" className="hover:text-[#1A1F1C]">Shoppable rooms</a></li>
              <li><a href="#collection" className="hover:text-[#1A1F1C]">All furniture pieces</a></li>
              <li><a href="#studio" className="hover:text-[#1A1F1C]">Vester custom studio</a></li>
              <li><a href="#materials" className="hover:text-[#1A1F1C]">Timber & Kvadrat care</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <p className="font-medium text-[#1A1F1C]">Care & ownership</p>
            <ul className="space-y-1.5 text-xs">
              <li>15-year individual spare-parts archive</li>
              <li>10-year structural dry-joinery guarantee</li>
              <li>30-day home trial with flat-pack return pickup</li>
              <li>FSC® Chain-of-Custody certified (FSC-C148291)</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Koben Furniture Works ApS. All rights reserved.</p>
          <p>Crafted as an interactive client review showcase — dimensions and pricing dynamically linked.</p>
        </div>
      </div>
    </footer>
  );
};
