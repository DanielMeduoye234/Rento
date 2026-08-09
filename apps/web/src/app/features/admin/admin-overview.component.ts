import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConvexService } from '../../core/services/convex-mock.service';

@Component({
  selector: 'app-admin-overview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 lg:px-8 py-10 space-y-8">
      
      <div class="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <span class="text-xs font-mono uppercase text-purple-400">Platform Admin</span>
          <h1 class="font-display font-extrabold text-3xl text-white">Marketplace Control Center</h1>
        </div>
        <div class="flex items-center gap-2">
          <span class="px-3 py-1 rounded-full text-xs font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20">
            System Healthy
          </span>
        </div>
      </div>

      <!-- Marketplace GMV & Platform Metrics -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="glass-card p-5 rounded-2xl border border-white/10">
          <div class="text-[10px] font-mono text-white/40 uppercase">Gross Merchandise Value (GMV)</div>
          <div class="font-display font-extrabold text-2xl text-purple-400 mt-1">$124,500</div>
          <div class="text-[11px] text-aurora-400 mt-1">+24% MoM</div>
        </div>

        <div class="glass-card p-5 rounded-2xl border border-white/10">
          <div class="text-[10px] font-mono text-white/40 uppercase">Platform Fees Collected</div>
          <div class="font-display font-extrabold text-2xl text-white mt-1">$9,960</div>
          <div class="text-[11px] text-white/50 mt-1">8% platform margin</div>
        </div>

        <div class="glass-card p-5 rounded-2xl border border-white/10">
          <div class="text-[10px] font-mono text-white/40 uppercase">Active Listings</div>
          <div class="font-display font-extrabold text-2xl text-white mt-1">6 Pods</div>
          <div class="text-[11px] text-white/50 mt-1">0 pending moderation</div>
        </div>

        <div class="glass-card p-5 rounded-2xl border border-white/10">
          <div class="text-[10px] font-mono text-white/40 uppercase">Total Users</div>
          <div class="font-display font-extrabold text-2xl text-aurora-400 mt-1">1,420</div>
          <div class="text-[11px] text-white/50 mt-1">320 Host partners</div>
        </div>
      </div>

      <!-- Recent Marketplace Bookings -->
      <div class="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
        <h3 class="font-display font-bold text-xl text-white">Recent Platform Bookings & Audit Records</h3>
        
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs text-white/80">
            <thead class="bg-white/5 font-mono text-[10px] uppercase text-white/40">
              <tr>
                <th class="p-3">Ref</th>
                <th class="p-3">Customer</th>
                <th class="p-3">Pod</th>
                <th class="p-3">Dates</th>
                <th class="p-3">Total</th>
                <th class="p-3">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/10">
              @for (b of convex.bookings(); track b.id) {
                <tr>
                  <td class="p-3 font-mono text-aurora-400 font-bold">{{ b.bookingRef }}</td>
                  <td class="p-3">{{ b.customerName }}</td>
                  <td class="p-3">{{ b.podTitle }}</td>
                  <td class="p-3">{{ b.startDate }} to {{ b.endDate }}</td>
                  <td class="p-3 font-bold text-white">$\{{ b.quote.grandTotalCents / 100 }}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded text-[10px] uppercase font-mono bg-aurora-500/20 text-aurora-400 border border-aurora-500/30">
                      {{ b.status }}
                    </span>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `
})
export class AdminOverviewComponent {
  public convex = inject(ConvexService);
}
