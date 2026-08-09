import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConvexService } from '../../core/services/convex-mock.service';

@Component({
  selector: 'app-account-overview',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-7xl mx-auto px-4 lg:px-8 py-10 space-y-8">
      
      <!-- Account Header -->
      <div class="flex items-center gap-4 glass-card p-6 rounded-3xl border border-white/10">
        <img [src]="convex.currentUser().avatar" [alt]="convex.currentUser().name" class="w-16 h-16 rounded-full object-cover border-2 border-aurora-500/40" />
        <div>
          <div class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-aurora-500/10 text-aurora-400 border border-aurora-500/20 mb-1">
            {{ convex.currentUser().role }}
          </div>
          <h1 class="font-display font-bold text-2xl text-white">{{ convex.currentUser().name }}</h1>
          <div class="text-xs text-white/60">{{ convex.currentUser().email }}</div>
        </div>
      </div>

      <!-- Bookings Section -->
      <div class="space-y-4">
        <h2 class="font-display font-extrabold text-2xl text-white">My Trips & Reservations</h2>

        <div class="space-y-4">
          @for (b of convex.customerBookings(); track b.id) {
            <div class="glass-card p-6 rounded-2xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div class="space-y-1">
                <div class="flex items-center gap-2">
                  <span class="font-mono text-xs text-aurora-400 font-bold">{{ b.bookingRef }}</span>
                  <span class="px-2 py-0.5 rounded text-[10px] uppercase font-mono bg-aurora-500/20 text-aurora-400 border border-aurora-500/30">
                    {{ b.status }}
                  </span>
                </div>
                <h3 class="font-display font-bold text-xl text-white">{{ b.podTitle }}</h3>
                <div class="text-xs text-white/60">{{ b.startDate }} to {{ b.endDate }} • {{ b.guests }} Guests • {{ b.deliveryAddress.city }}, {{ b.deliveryAddress.state }}</div>
              </div>

              <div class="flex items-center gap-3">
                <div class="text-right">
                  <div class="text-[10px] text-white/40 uppercase">Total Paid</div>
                  <div class="font-display font-bold text-lg text-white">$\{{ b.quote.grandTotalCents / 100 }}</div>
                </div>
                <a [routerLink]="['/booking/success', b.id]" class="btn-secondary text-xs px-4 py-2">
                  View Trip Pass
                </a>
              </div>
            </div>
          }
        </div>
      </div>

    </div>
  `
})
export class AccountOverviewComponent {
  public convex = inject(ConvexService);
}
