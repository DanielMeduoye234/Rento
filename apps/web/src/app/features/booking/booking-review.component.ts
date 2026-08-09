import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ConvexService } from '../../core/services/convex-mock.service';
import { PriceQuoteSnapshot } from '@rento/shared';

@Component({
  selector: 'app-booking-review',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    @if (hold) {
      <div class="max-w-4xl mx-auto px-4 py-10 space-y-8">
        
        <!-- Header & Expiration Countdown -->
        <div class="glass-panel p-4 rounded-2xl border border-aurora-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <span class="w-3 h-3 rounded-full bg-aurora-400 animate-ping"></span>
            <div>
              <div class="font-display font-bold text-white text-base">Temporary Checkout Hold Active</div>
              <div class="text-xs text-white/60">Your dates and pod configuration are reserved during review.</div>
            </div>
          </div>
          <div class="px-4 py-2 rounded-xl bg-obsidian-950 border border-white/10 font-mono text-xs text-aurora-400">
            Hold Expires in 14:52
          </div>
        </div>

        <h1 class="font-display font-extrabold text-3xl text-white">Review Logistics & Pricing</h1>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          <!-- Logistics Form -->
          <div class="md:col-span-7 space-y-6">
            
            <div class="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
              <h3 class="font-display font-bold text-lg text-white">Delivery Site Address</h3>
              
              <div class="space-y-3">
                <div>
                  <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">Street Address</label>
                  <input [(ngModel)]="address.street" class="w-full glass-input rounded-xl px-3 py-2 text-xs" />
                </div>

                <div class="grid grid-cols-3 gap-2">
                  <div>
                    <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">City</label>
                    <input [(ngModel)]="address.city" class="w-full glass-input rounded-xl px-3 py-2 text-xs" />
                  </div>
                  <div>
                    <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">State</label>
                    <input [(ngModel)]="address.state" class="w-full glass-input rounded-xl px-3 py-2 text-xs" />
                  </div>
                  <div>
                    <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">Zip Code</label>
                    <input [(ngModel)]="address.zip" class="w-full glass-input rounded-xl px-3 py-2 text-xs" />
                  </div>
                </div>

                <div>
                  <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">Terrain & Access Notes</label>
                  <textarea [(ngModel)]="address.terrainNotes" rows="2" placeholder="e.g. Meadow site behind main cabin. Flat ground with 4m overhead clearance." class="w-full glass-input rounded-xl px-3 py-2 text-xs"></textarea>
                </div>
              </div>
            </div>

            <!-- Coupon Code -->
            <div class="glass-card p-4 rounded-2xl border border-white/10 flex items-center gap-3">
              <input [(ngModel)]="couponCode" placeholder="Enter coupon code (e.g. WELCOME10)" class="w-full glass-input rounded-xl px-3 py-2 text-xs uppercase" />
              <button (click)="applyCoupon()" class="btn-secondary text-xs px-4 py-2 shrink-0">Apply</button>
            </div>

          </div>

          <!-- Price Quote Summary Card -->
          <div class="md:col-span-5">
            <div class="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
              <h3 class="font-display font-bold text-lg text-white">Price Quote Snapshot</h3>

              @if (quote) {
                <div class="space-y-2 text-xs text-white/80">
                  <div class="flex justify-between">
                    <span>Nightly Rate ($\{{ quote.nightlyRateCents / 100 }} x {{ quote.nights }})</span>
                    <span>$\{{ quote.nightsSubtotalCents / 100 }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>$\{{ quote.deliveryFeeCents / 100 }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Setup & Calibration</span>
                    <span>$\{{ quote.setupFeeCents / 100 }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Cleaning Fee</span>
                    <span>$\{{ quote.cleaningFeeCents / 100 }}</span>
                  </div>
                  @if (quote.discountCents > 0) {
                    <div class="flex justify-between text-aurora-400 font-bold">
                      <span>Discount ({{ quote.couponCode }})</span>
                      <span>-$\{{ quote.discountCents / 100 }}</span>
                    </div>
                  }
                  <div class="flex justify-between">
                    <span>Platform Fee (8%)</span>
                    <span>$\{{ quote.platformFeeCents / 100 }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Estimated Tax</span>
                    <span>$\{{ quote.taxCents / 100 }}</span>
                  </div>
                  <div class="flex justify-between pt-2 border-t border-white/10 font-bold text-white text-base">
                    <span>Grand Total</span>
                    <span class="text-aurora-400">$\{{ quote.grandTotalCents / 100 }}</span>
                  </div>
                </div>
              }

              <button (click)="proceedToPayment()" class="btn-primary w-full py-3.5 text-xs font-bold rounded-xl">
                Proceed to Payment
              </button>
            </div>
          </div>

        </div>

      </div>
    }
  `
})
export class BookingReviewComponent implements OnInit {
  public convex = inject(ConvexService);
  private router = inject(Router);

  public couponCode = '';
  public quote: PriceQuoteSnapshot | undefined;

  public address = {
    street: '820 Red Mountain Road',
    city: 'Aspen',
    state: 'CO',
    zip: '81611',
    lat: 39.1911,
    lng: -106.8175,
    terrainNotes: 'Flat grassy meadow site next to aspen grove.'
  };

  public get hold() {
    return this.convex.activeHold();
  }

  ngOnInit(): void {
    if (!this.hold) {
      const activePods = this.convex.activePods();
      if (activePods.length > 0) {
        const pod = activePods[0];
        const config = {
          id: 'cfg_temp',
          podId: pod.id,
          podSlug: pod.slug,
          materialShell: pod.configDefaults.materialShell,
          interiorPackage: pod.configDefaults.interiorPackage,
          bedLayout: pod.configDefaults.bedLayout,
          lightingPreset: pod.configDefaults.lightingPreset,
          climatePackage: pod.configDefaults.climatePackage,
          addOns: pod.configDefaults.addOns,
          createdAt: new Date().toISOString()
        };
        this.convex.createHold(pod, config, '2026-09-10', '2026-09-13', 2);
      }
    }
    this.recalculate();
  }

  recalculate() {
    if (this.hold) {
      this.quote = this.convex.calculateQuote(
        this.hold.pod,
        this.hold.config,
        this.hold.startDate,
        this.hold.endDate,
        this.couponCode
      );
    }
  }

  applyCoupon() {
    this.recalculate();
  }

  proceedToPayment() {
    if (this.hold && this.quote) {
      this.router.navigate(['/booking', this.hold.config.id, 'checkout']);
    }
  }
}
