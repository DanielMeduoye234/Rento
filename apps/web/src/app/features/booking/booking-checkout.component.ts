import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ConvexService } from '../../core/services/convex-mock.service';
import { PriceQuoteSnapshot } from '@rento/shared';

@Component({
  selector: 'app-booking-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="max-w-3xl mx-auto px-4 py-10 space-y-8">
      
      <div class="text-center space-y-2">
        <span class="px-3 py-1 rounded-full text-xs font-mono bg-solar-500/20 text-solar-400 border border-solar-500/30">
          Stripe Test Mode Payment
        </span>
        <h1 class="font-display font-extrabold text-3xl text-white">Authenticated Checkout</h1>
        <p class="text-xs text-white/60">Complete payment details to confirm your pod reservation.</p>
      </div>

      <div class="glass-card p-8 rounded-3xl border border-white/10 space-y-6">
        
        <!-- Contact & Guest Info -->
        <div class="space-y-4">
          <h3 class="font-display font-bold text-lg text-white">Contact & Guest Details</h3>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">Guest Name</label>
              <input [(ngModel)]="convex.currentUser().name" readonly class="w-full glass-input rounded-xl px-3 py-2 text-xs bg-white/5" />
            </div>
            <div>
              <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">Email Address</label>
              <input [(ngModel)]="convex.currentUser().email" readonly class="w-full glass-input rounded-xl px-3 py-2 text-xs bg-white/5" />
            </div>
          </div>
        </div>

        <!-- Payment Card Input (Stripe Test Mode Mock) -->
        <div class="space-y-4 pt-4 border-t border-white/10">
          <div class="flex items-center justify-between">
            <h3 class="font-display font-bold text-lg text-white">Payment Method</h3>
            <span class="text-xs font-mono text-aurora-400">Encrypted 256-Bit SSL</span>
          </div>

          <div class="space-y-3">
            <div>
              <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">Card Number (Test Mode)</label>
              <input [(ngModel)]="cardNumber" class="w-full glass-input rounded-xl px-3 py-2 text-xs font-mono" />
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">Expiry Date</label>
                <input [(ngModel)]="cardExp" class="w-full glass-input rounded-xl px-3 py-2 text-xs font-mono" />
              </div>
              <div>
                <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">CVC Code</label>
                <input [(ngModel)]="cardCvc" class="w-full glass-input rounded-xl px-3 py-2 text-xs font-mono" />
              </div>
            </div>
          </div>
        </div>

        <!-- Agreement Terms -->
        <div class="pt-4 border-t border-white/10 space-y-3">
          <label class="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" [(ngModel)]="agreedTerms" class="w-4 h-4 mt-0.5 accent-aurora-400" />
            <span class="text-xs text-white/70 leading-relaxed">
              I agree to the <a routerLink="/legal/terms" class="text-aurora-400 underline">Terms of Service</a>, <a routerLink="/legal/cancellation" class="text-aurora-400 underline">Cancellation Policy</a>, and consent to site delivery logistics checks.
            </span>
          </label>
        </div>

        @if (errorMessage) {
          <p class="text-xs text-red-300" role="alert">{{ errorMessage }}</p>
        }

        <button (click)="submitPayment()" [disabled]="!agreedTerms || isSubmitting" class="btn-primary w-full py-4 text-sm font-bold rounded-xl flex items-center justify-center gap-2">
          @if (isSubmitting) {
            <span class="w-4 h-4 rounded-full border-2 border-obsidian-950 border-t-transparent animate-spin"></span>
            <span>Processing Payment...</span>
          } @else {
            <span>Pay & Confirm Booking</span>
          }
        </button>

      </div>

    </div>
  `
})
export class BookingCheckoutComponent implements OnInit {
  public convex = inject(ConvexService);
  private router = inject(Router);

  public cardNumber = '4242 •••• •••• 4242';
  public cardExp = '12/28';
  public cardCvc = '888';
  public agreedTerms = true;
  public isSubmitting = false;
  public errorMessage = '';

  ngOnInit(): void {}

  submitPayment() {
    const hold = this.convex.activeHold();
    if (!hold) {
      this.errorMessage = 'Your reservation hold is no longer active. Return to the property to begin checkout again.';
      return;
    }

    this.errorMessage = '';
    this.isSubmitting = true;
    setTimeout(() => {
      try {
        const quote = this.convex.calculateQuote(hold.pod, hold.config, hold.startDate, hold.endDate);
        const address = {
          street: '820 Red Mountain Road',
          city: 'Aspen',
          state: 'CO',
          zip: '81611',
          lat: 39.1911,
          lng: -106.8175,
          terrainNotes: 'Flat meadow site.'
        };
        const booking = this.convex.confirmBooking(address, quote);
        this.router.navigate(['/booking/success', booking.id]);
      } catch {
        this.errorMessage = 'We could not confirm your booking. Return to the property and try checkout again.';
      } finally {
        this.isSubmitting = false;
      }
    }, 1200);
  }
}
