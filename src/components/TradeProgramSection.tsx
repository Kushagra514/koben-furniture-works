import React, { useState } from 'react';
import { Check, Package } from 'lucide-react';

export const TradeProgramSection: React.FC<{ onOpenSpec: () => void }> = ({ onOpenSpec }) => {
  const [studioName, setStudioName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [projectType, setProjectType] = useState('Residential architecture');
  const [selectedBox, setSelectedBox] = useState('Complete Timber & Kvadrat Wool Library');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studioName.trim() || !workEmail.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="trade" className="py-16 sm:py-24 bg-[#1A1F1C] text-[#F6F7F5] no-print">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 6 Columns: Architect & Hospitality Desk Overview */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-white leading-[1.12]">
              Trade specifications, CAD files, and physical sample boxes for interior architects
            </h2>
            <p className="text-base text-[#C2C8C4] leading-relaxed max-w-[56ch]">
              Our Copenhagen contract desk supports residential architects, workplace studios, and boutique hospitality teams with tiered trade pricing, 2D/3D BIM blocks (Revit, Rhino, SketchUp), and custom COM upholstery runs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#242B27] border border-[#343D38] rounded-[2px]">
                <p className="text-sm font-medium text-white mb-1">18% to 28% trade partner terms</p>
                <p className="text-xs text-[#C2C8C4] leading-relaxed">
                  Transparent net pricing from single-room residential commissions up to multi-floor workspace schedules.
                </p>
              </div>
              <div className="p-4 bg-[#242B27] border border-[#343D38] rounded-[2px]">
                <p className="text-sm font-medium text-white mb-1">48-hour material swatch courier</p>
                <p className="text-xs text-[#C2C8C4] leading-relaxed">
                  Solid oiled oak, white-soap ash, smoked oak blocks, and 18 Kvadrat wool cuttings shipped complimentary.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenSpec}
                className="min-h-[46px] px-5 border border-[#4D5852] hover:border-white text-white text-sm font-medium rounded-[2px] transition-colors"
              >
                Review & print current project spec schedule
              </button>
            </div>
          </div>

          {/* Right 6 Columns: Complimentary Physical Swatch Box Request */}
          <div className="lg:col-span-6 bg-[#F6F7F5] text-[#1A1F1C] rounded-[2px] p-6 sm:p-8 border border-[#DCE0DA]">
            {submitted ? (
              <div className="py-6 space-y-4">
                <div className="w-10 h-10 rounded-[2px] bg-[#2C5E43] text-white flex items-center justify-center">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-medium text-[#1A1F1C]">
                  Material sample box scheduled for dispatch
                </h3>
                <p className="text-sm text-[#525A54] leading-relaxed">
                  We have logged <strong className="text-[#1A1F1C]">{selectedBox}</strong> for{' '}
                  <strong className="text-[#1A1F1C]">{studioName}</strong>. Tracking details and direct CAD download credentials have been sent to{' '}
                  <strong className="text-[#1A1F1C]">{workEmail}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setStudioName('');
                    setWorkEmail('');
                  }}
                  className="min-h-[42px] px-4 bg-[#EEF0EC] hover:bg-[#E1E5DE] text-xs font-medium text-[#1A1F1C] rounded-[2px]"
                >
                  Request another sample kit
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-2.5 mb-2">
                  <Package className="w-5 h-5 text-[#234B6E]" aria-hidden="true" />
                  <h3 className="text-lg font-medium text-[#1A1F1C]">
                    Order a complimentary studio sample box
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="trade-studio-name" className="block text-xs font-medium text-[#1A1F1C] mb-1.5">
                      Practice or studio name
                    </label>
                    <input
                      id="trade-studio-name"
                      type="text"
                      required
                      value={studioName}
                      onChange={(e) => setStudioName(e.target.value)}
                      placeholder="e.g., Lind & Partners Arkitekter"
                      className="w-full min-h-[44px] px-3.5 bg-white border border-[#DCE0DA] rounded-[2px] text-sm text-[#1A1F1C] placeholder:text-[#6E7770]"
                    />
                  </div>
                  <div>
                    <label htmlFor="trade-work-email" className="block text-xs font-medium text-[#1A1F1C] mb-1.5">
                      Studio email address
                    </label>
                    <input
                      id="trade-work-email"
                      type="email"
                      required
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="architect@studio.dk"
                      className="w-full min-h-[44px] px-3.5 bg-white border border-[#DCE0DA] rounded-[2px] text-sm text-[#1A1F1C] placeholder:text-[#6E7770]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="trade-project-sector" className="block text-xs font-medium text-[#1A1F1C] mb-1.5">
                      Primary project sector
                    </label>
                    <select
                      id="trade-project-sector"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full min-h-[44px] px-3 bg-white border border-[#DCE0DA] rounded-[2px] text-sm text-[#1A1F1C]"
                    >
                      <option>Residential architecture</option>
                      <option>Creative office & studio</option>
                      <option>Boutique hotel & dining</option>
                      <option>Public & cultural institution</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="trade-swatch-box" className="block text-xs font-medium text-[#1A1F1C] mb-1.5">
                      Material sample set
                    </label>
                    <select
                      id="trade-swatch-box"
                      value={selectedBox}
                      onChange={(e) => setSelectedBox(e.target.value)}
                      className="w-full min-h-[44px] px-3 bg-white border border-[#DCE0DA] rounded-[2px] text-sm text-[#1A1F1C]"
                    >
                      <option>Complete Timber & Kvadrat Wool Library</option>
                      <option>FSC Hardwood Blocks (Oak, Smoked Oak, Ash)</option>
                      <option>Powder-Coated Steel & Spun Metal Finishes</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] px-5 bg-[#234B6E] hover:bg-[#193752] text-white text-sm font-medium rounded-[2px] transition-colors mt-2"
                >
                  Dispatch complimentary sample box
                </button>
                <p className="text-xs text-[#525A54]">
                  Dispatched carbon-neutral via DHL Express across Europe, UK, and North America.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
