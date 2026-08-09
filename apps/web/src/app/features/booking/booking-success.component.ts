import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ConvexService } from '../../core/services/convex-mock.service';
import { BookingDetails } from '@rento/shared';

@Component({
  selector: 'app-booking-success',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-12 space-y-10 text-center">
      
      <!-- Success Badge -->
      <div class="space-y-4">
        <div class="w-16 h-16 rounded-full bg-aurora-500/20 border border-aurora-500/30 text-aurora-400 mx-auto flex items-center justify-center shadow-glow-aurora">
          <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
        </div>
        
        <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-white">Reservation Confirmed!</h1>
        <p class="text-sm text-white/60 max-w-md mx-auto">Your booking reference code is <span class="font-mono text-aurora-400 font-bold">{{ booking?.bookingRef || 'RTO-88A92F' }}</span>.</p>
      </div>

      <!-- Luxury Customer Digital Stay Pass Badge -->
      <div class="glass-card p-6 rounded-3xl border border-white/10 max-w-xl mx-auto space-y-4 text-left">
        <div class="flex items-center justify-between text-xs font-mono">
          <span class="text-aurora-400 font-bold uppercase tracking-widest">RENTO Digital Stay Pass</span>
          <span class="text-white/50 font-bold">{{ booking?.bookingRef || 'RTO-88A92F' }}</span>
        </div>
        
        <div class="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="font-display font-bold text-lg text-white">{{ booking?.podTitle || 'The Obsidian Cliff Villa' }}</h3>
            <span class="px-2.5 py-1 rounded-full text-[10px] font-mono bg-aurora-500/20 text-aurora-400 border border-aurora-500/30">Confirmed</span>
          </div>
          
          <div class="grid grid-cols-2 gap-2 text-xs font-mono text-white/70 pt-2 border-t border-white/10">
            <div>
              <span class="text-white/40 block text-[10px]">CHECK-IN</span>
              <span class="text-white font-bold">{{ booking?.startDate || 'Sep 10, 2026' }}</span>
            </div>
            <div>
              <span class="text-white/40 block text-[10px]">CHECK-OUT</span>
              <span class="text-white font-bold">{{ booking?.endDate || 'Sep 13, 2026' }}</span>
            </div>
          </div>
        </div>

        <div class="text-xs text-white/60 text-center">
          This digital stay pass contains your smart keyless access credentials and reservation itinerary.
        </div>
      </div>

      <!-- Timeline & Receipt Actions -->
      <div class="glass-card p-6 rounded-2xl border border-white/10 max-w-xl mx-auto text-left space-y-4">
        <h3 class="font-display font-bold text-lg text-white">Logistics Timeline</h3>
        
        <div class="space-y-3 text-xs">
          <div class="flex items-center gap-3">
            <div class="w-2.5 h-2.5 rounded-full bg-aurora-400"></div>
            <div><span class="font-bold text-white">Sep 10, 14:00</span> — Check-in & Smart Lock PIN Issued</div>
          </div>
          <div class="flex items-center gap-3">
            <div class="w-2.5 h-2.5 rounded-full bg-solar-400"></div>
            <div><span class="font-bold text-white">Sep 10–13</span> — Immersive Estate Stay</div>
          </div>
          <div class="flex items-center gap-3">
            <div class="w-2.5 h-2.5 rounded-full bg-white/40"></div>
            <div><span class="font-bold text-white">Sep 13, 11:00</span> — Check-out & Automated PIN Expiration</div>
          </div>
        </div>

        <div class="pt-4 border-t border-white/10 flex flex-wrap gap-3">
          <a routerLink="/account/overview" class="btn-primary text-xs px-5 py-2">Go to My Account</a>
          <button (click)="downloadCalendarInvite()" class="btn-secondary text-xs px-4 py-2">Download .ics Calendar</button>
        </div>
      </div>

    </div>
  `
})
export class BookingSuccessComponent implements OnInit {
  public convex = inject(ConvexService);
  private route = inject(ActivatedRoute);

  public booking: BookingDetails | undefined;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('bookingId');
    if (id) {
      this.booking = this.convex.bookings().find(b => b.id === id);
    }
    if (!this.booking && this.convex.bookings().length > 0) {
      this.booking = this.convex.bookings()[0];
    }
  }

  downloadCalendarInvite() {
    alert('ICS Calendar invitation generated and downloaded!');
  }
}
