import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-safety',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-white">Safety & Structural Integrity Standards</h1>
      <div class="glass-card p-8 rounded-3xl border border-white/10 space-y-4 text-xs sm:text-sm text-white/80 leading-relaxed">
        <p>Every RENTO pod undergoes rigorous structural engineering and environmental stress testing before site deployment.</p>
        <ul class="list-disc pl-5 space-y-2">
          <li><strong>Aviation-Grade Acrylic:</strong> Shatterproof UV-filtered canopy rated for 140 mph wind gusts.</li>
          <li><strong>Subzero Thermal Insulation:</strong> Dual heat pumps operate reliably down to -20°F.</li>
          <li><strong>Integrated Carbon Monoxide & Smoke Detectors:</strong> Real-time automated safety alarms.</li>
        </ul>
      </div>
    </div>
  `
})
export class SafetyComponent {}
