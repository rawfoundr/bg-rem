import React from 'react';
import { Check, Sparkles } from 'lucide-react';

interface PricingSectionProps {
  onUpgradeClick?: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onUpgradeClick }) => {

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Decorative soft glowing backdrops */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-white/[0.015] blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-white/[0.01] blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-16">
          <span className="bg-white/[0.04] border border-white/10 text-white/50 text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full">
            Transparent Pricing
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mt-4 font-sans">
            Upgrade Plans
          </h2>
          <p className="text-sm md:text-base text-white/40 mt-3 max-w-xl mx-auto">
            Choose the plan that fits your workflow. Start removing backgrounds instantly.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          {/* Card 1: Free */}
          <div className="liquid-glass border border-white/5 rounded-3xl p-8 flex flex-col justify-between hover:border-white/15 transition-all duration-300 hover:scale-[1.01]">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-semibold text-white/70">Free</span>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-white">₹0</span>
                <span className="text-xs text-white/40 ml-1">/ month</span>
              </div>
              <p className="text-xs text-white/40 mb-6">
                Great for personal projects and quick one-off background removals.
              </p>
              
              <hr className="border-white/10 mb-6" />

              <ul className="space-y-3.5 text-xs text-white/60 mb-8">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white/80 flex-shrink-0" />
                  <span>5 Background Removals / Month</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white/80 flex-shrink-0" />
                  <span>HD Downloads</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white/80 flex-shrink-0" />
                  <span>Single Image Upload</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white/80 flex-shrink-0" />
                  <span>Standard Processing</span>
                </li>
              </ul>
            </div>

            <button className="w-full py-3 rounded-full border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] text-white font-medium text-xs tracking-wide transition-all duration-200 active:scale-95">
              Start Free
            </button>
          </div>

          {/* Card 2: Pro (Highlighted Card) */}
          <div className="liquid-glass-highlight border border-white/20 rounded-3xl p-8 flex flex-col justify-between hover:border-white/30 transition-all duration-300 hover:scale-[1.02] relative shadow-xl shadow-black/85">
            {/* Top glass reflection badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white/15 border border-white/20 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-wider px-3.5 py-1 rounded-full flex items-center gap-1 shadow-md shadow-black/40">
              <Sparkles className="w-3 h-3 fill-white/10" />
              Most Popular
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-bold text-white flex items-center gap-1.5">
                  Pro
                </span>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-white">₹99</span>
                <span className="text-xs text-white/50 ml-1">/ month</span>
              </div>
              <p className="text-xs text-white/50 mb-6">
                Perfect for designers, creators, and professionals needing speed and volume.
              </p>

              <hr className="border-white/15 mb-6" />

              <ul className="space-y-3.5 text-xs text-white/85 mb-8">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white flex-shrink-0" />
                  <span className="font-medium">Unlimited Background Removal</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white flex-shrink-0" />
                  <span>Faster AI Processing</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white flex-shrink-0" />
                  <span>Priority Queue</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white flex-shrink-0" />
                  <span>HD Images</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white flex-shrink-0" />
                  <span>Image History</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white flex-shrink-0" />
                  <span>Commercial Use</span>
                </li>
              </ul>
            </div>

            <button 
              onClick={onUpgradeClick}
              className="w-full py-3 rounded-full bg-white hover:bg-white/95 text-black font-bold text-xs tracking-wide transition-all duration-200 active:scale-95 shadow-[0_4px_24px_rgba(255,255,255,0.12)] glass-shimmer"
            >
              Upgrade to Pro
            </button>
          </div>

          {/* Card 3: Custom */}
          <div className="liquid-glass border border-white/5 rounded-3xl p-8 flex flex-col justify-between hover:border-white/15 transition-all duration-300 hover:scale-[1.01]">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-semibold text-white/70">Custom</span>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-extrabold text-white">Custom</span>
                <span className="text-xs text-white/40 block mt-1">For Teams & Businesses</span>
              </div>
              <p className="text-xs text-white/40 mb-6">
                Tailored solutions with dedicated infrastructure and volume pricing.
              </p>

              <hr className="border-white/10 mb-6" />

              <ul className="space-y-3.5 text-xs text-white/60 mb-8">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white/80 flex-shrink-0" />
                  <span>Custom Credits</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white/80 flex-shrink-0" />
                  <span>API Access</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white/80 flex-shrink-0" />
                  <span>Team Workspace</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white/80 flex-shrink-0" />
                  <span>Dedicated Support</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-white/80 flex-shrink-0" />
                  <span>Custom SLAs</span>
                </li>
              </ul>
            </div>

            <button className="w-full py-3 rounded-full border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] text-white font-medium text-xs tracking-wide transition-all duration-200 active:scale-95">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
