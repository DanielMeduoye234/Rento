import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pricing-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-white">Transparent Pricing Policy</h1>
      <div class="glass-card p-8 rounded-3xl border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed">
        <p>RENTO believes in 100% price transparency. No hidden charges or unexpected surprise fees at checkout.</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
          <div class="p-4 bg-white/5 rounded-2xl border border-white/10">
            <h4 class="font-bold text-white">Base Nightly Rate</h4>
            <p class="text-xs text-white/60 mt-1">Covers pod occupancy, solar power, and climate control.</p>
          </div>
          <div class="p-4 bg-white/5 rounded-2xl border border-white/10">
            <h4 class="font-bold text-white">White-Glove Delivery</h4>
            <p class="text-xs text-white/60 mt-1">Covers roundtrip hydraulic rig transportation & 90-min setup.</p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class PricingPageComponent {}
