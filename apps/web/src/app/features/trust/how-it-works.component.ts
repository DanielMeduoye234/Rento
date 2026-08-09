import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-5xl mx-auto px-4 py-12 space-y-10">
      
      <div class="text-center space-y-3">
        <span class="text-xs font-mono uppercase text-aurora-400">White-Glove Logistics</span>
        <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-white">How RENTO Pod Delivery Works</h1>
        <p class="text-sm text-white/60 max-w-xl mx-auto">
          We bring luxury transparent geodesic domes and micro-suites directly to your chosen site, complete with white-glove setup and 24/7 support.
        </p>
      </div>

      <div class="space-y-6">
        <div class="glass-card p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row gap-6 items-center">
          <div class="w-16 h-16 rounded-2xl bg-aurora-500/10 border border-aurora-500/20 text-aurora-400 font-mono font-extrabold text-2xl flex items-center justify-center shrink-0">1</div>
          <div>
            <h3 class="font-display font-bold text-xl text-white">Configure & Inspect in 3D</h3>
            <p class="text-xs sm:text-sm text-white/70 mt-1 leading-relaxed">Choose your exterior canopy material (Obsidian, Cedar, Smoked Glass), interior furniture suite, bed layout, lighting presets, and modular add-ons like computerized telescopes or sauna decks.</p>
          </div>
        </div>

        <div class="glass-card p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row gap-6 items-center">
          <div class="w-16 h-16 rounded-2xl bg-aurora-500/10 border border-aurora-500/20 text-aurora-400 font-mono font-extrabold text-2xl flex items-center justify-center shrink-0">2</div>
          <div>
            <h3 class="font-display font-bold text-xl text-white">AI Site Feasibility Verification</h3>
            <p class="text-xs sm:text-sm text-white/70 mt-1 leading-relaxed">Our AI logistics engine automatically analyzes terrain slope, vehicle access radius, and overhead clearance for your delivery address.</p>
          </div>
        </div>

        <div class="glass-card p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row gap-6 items-center">
          <div class="w-16 h-16 rounded-2xl bg-aurora-500/10 border border-aurora-500/20 text-aurora-400 font-mono font-extrabold text-2xl flex items-center justify-center shrink-0">3</div>
          <div>
            <h3 class="font-display font-bold text-xl text-white">90-Minute On-Site Installation</h3>
            <p class="text-xs sm:text-sm text-white/70 mt-1 leading-relaxed">Certified technicians arrive with our hydraulic delivery rig, level the pod platform, activate climate heat pumps and solar batteries, and provide a 3D control orientation.</p>
          </div>
        </div>
      </div>

    </div>
  `
})
export class HowItWorksComponent {}
