import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConvexService } from '../../core/services/convex-mock.service';

@Component({
  selector: 'app-partner-overview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 lg:px-8 py-10 space-y-8">
      
      <div class="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <span class="text-xs font-mono uppercase text-solar-400">Host Dashboard</span>
          <h1 class="font-display font-extrabold text-3xl text-white">Partner Operations & Telemetry</h1>
        </div>
        <button class="btn-primary text-xs px-4 py-2 bg-gradient-to-r from-solar-500 to-solar-600 text-obsidian-950 font-bold">
          + Add New Estate Listing
        </button>
      </div>

      <!-- KPI Metrics -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="glass-card p-5 rounded-2xl border border-white/10">
          <div class="text-[10px] font-mono text-white/40 uppercase">Total Revenue (MTD)</div>
          <div class="font-display font-extrabold text-2xl text-solar-400 mt-1">$14,850</div>
          <div class="text-[11px] text-aurora-400 mt-1">+18% vs last month</div>
        </div>

        <div class="glass-card p-5 rounded-2xl border border-white/10">
          <div class="text-[10px] font-mono text-white/40 uppercase">Occupancy Rate</div>
          <div class="font-display font-extrabold text-2xl text-white mt-1">91.4%</div>
          <div class="text-[11px] text-aurora-400 mt-1">Aspen & Lake Tahoe</div>
        </div>

        <div class="glass-card p-5 rounded-2xl border border-white/10">
          <div class="text-[10px] font-mono text-white/40 uppercase">Active Units</div>
          <div class="font-display font-extrabold text-2xl text-white mt-1">5 Properties</div>
          <div class="text-[11px] text-white/50 mt-1">100% operational status</div>
        </div>

        <div class="glass-card p-5 rounded-2xl border border-white/10">
          <div class="text-[10px] font-mono text-white/40 uppercase">Host Rating</div>
          <div class="font-display font-extrabold text-2xl text-solar-400 mt-1">4.98 ★</div>
          <div class="text-[11px] text-white/50 mt-1">Superhost Certified</div>
        </div>
      </div>

      <!-- Operational Telemetry Dashboard -->
      <div class="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-display font-bold text-xl text-white">Property Maintenance & Diagnostics Heatmap</h3>
            <p class="text-xs text-white/60">Real-time solar battery storage, climate HVAC, and automated lock diagnostics.</p>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-mono bg-aurora-500/10 text-aurora-400 border border-aurora-500/20">
            Telemetry Operational
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div class="p-4 rounded-2xl border border-white/10 bg-white/5 space-y-2">
            <div class="flex items-center justify-between text-xs font-mono">
              <span class="text-white/60">Solar Micro-grid</span>
              <span class="text-aurora-400 font-bold">98% Capacity</span>
            </div>
            <div class="w-full bg-white/10 rounded-full h-2 overflow-hidden">
              <div class="bg-aurora-400 h-full w-[98%]"></div>
            </div>
            <p class="text-[11px] text-white/50">34.2 kWh stored across lithium batteries.</p>
          </div>

          <div class="p-4 rounded-2xl border border-white/10 bg-white/5 space-y-2">
            <div class="flex items-center justify-between text-xs font-mono">
              <span class="text-white/60">HVAC Climate Pump</span>
              <span class="text-aurora-400 font-bold">72°F Nominal</span>
            </div>
            <div class="w-full bg-white/10 rounded-full h-2 overflow-hidden">
              <div class="bg-solar-400 h-full w-[72%]"></div>
            </div>
            <p class="text-[11px] text-white/50">Optimal thermal insulation balance.</p>
          </div>

          <div class="p-4 rounded-2xl border border-white/10 bg-white/5 space-y-2">
            <div class="flex items-center justify-between text-xs font-mono">
              <span class="text-white/60">Keyless Access Locks</span>
              <span class="text-aurora-400 font-bold">Online</span>
            </div>
            <div class="w-full bg-white/10 rounded-full h-2 overflow-hidden">
              <div class="bg-emerald-400 h-full w-[100%]"></div>
            </div>
            <p class="text-[11px] text-white/50">Encrypted PIN code sync active.</p>
          </div>
        </div>
      </div>

    </div>
  `
})
export class PartnerOverviewComponent {
  public convex = inject(ConvexService);
}
