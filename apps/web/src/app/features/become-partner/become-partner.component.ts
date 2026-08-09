import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-become-partner',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="max-w-5xl mx-auto px-4 py-12 space-y-10">
      <div class="text-center space-y-3">
        <span class="text-xs font-mono text-solar-400 uppercase tracking-widest">Partner Program</span>
        <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-white">List Your Land & Pod Fleet</h1>
        <p class="text-xs sm:text-sm text-white/60 max-w-lg mx-auto">
          Monetize your scenic land or partner with RENTO to host luxury mobile escape pods.
        </p>
      </div>

      <!-- Host Revenue Calculator -->
      <div class="glass-card p-8 rounded-3xl border border-solar-500/30 space-y-6">
        <h3 class="font-display font-bold text-xl text-white">Host Estimated Revenue Calculator</h3>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label class="block text-xs font-mono text-white/60 uppercase mb-1">Number of Pod Units: {{ units }}</label>
            <input type="range" min="1" max="10" [(ngModel)]="units" (ngModelChange)="calculate()" class="w-full accent-solar-400" />
          </div>

          <div>
            <label class="block text-xs font-mono text-white/60 uppercase mb-1">Estimated Occupancy: {{ occupancy }}%</label>
            <input type="range" min="30" max="95" step="5" [(ngModel)]="occupancy" (ngModelChange)="calculate()" class="w-full accent-solar-400" />
          </div>
        </div>

        <div class="p-6 bg-obsidian-950 rounded-2xl border border-white/10 flex items-center justify-between">
          <div>
            <div class="text-xs text-white/40 uppercase font-mono">Estimated Monthly Host Earnings</div>
            <div class="font-display font-extrabold text-3xl text-solar-400">$\{{ monthlyEarnings.toLocaleString() }}</div>
          </div>
          <a routerLink="/auth/sign-in" class="btn-primary text-xs px-6 py-3 bg-gradient-to-r from-solar-500 to-solar-600 text-obsidian-950 font-bold">
            Start Partner Application
          </a>
        </div>
      </div>
    </div>
  `
})
export class BecomePartnerComponent {
  public units = 2;
  public occupancy = 75;
  public monthlyEarnings = 18000;

  calculate() {
    this.monthlyEarnings = Math.round(this.units * 400 * 30 * (this.occupancy / 100) * 0.80);
  }
}
