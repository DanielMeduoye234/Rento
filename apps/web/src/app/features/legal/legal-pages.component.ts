import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-12 space-y-6 text-white/80 text-xs sm:text-sm leading-relaxed">
      <h1 class="font-display font-extrabold text-3xl text-white">Terms of Service</h1>
      <p>Welcome to RENTO. By creating an account or reserving an escape pod, you agree to these Terms of Service...</p>
    </div>
  `
})
export class TermsComponent {}

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-12 space-y-6 text-white/80 text-xs sm:text-sm leading-relaxed">
      <h1 class="font-display font-extrabold text-3xl text-white">Privacy Policy</h1>
      <p>RENTO respects your privacy. We collect minimal personal data required for booking confirmation and white-glove site delivery...</p>
    </div>
  `
})
export class PrivacyComponent {}

@Component({
  selector: 'app-cancellation',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-12 space-y-6 text-white/80 text-xs sm:text-sm leading-relaxed">
      <h1 class="font-display font-extrabold text-3xl text-white">Cancellation & Refund Policy</h1>
      <p>Flexible bookings allow full refunds up to 48 hours prior to scheduled delivery...</p>
    </div>
  `
})
export class CancellationComponent {}
