import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConvexService } from '../../core/services/convex-mock.service';

@Component({
  selector: 'app-compare',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-7xl mx-auto px-4 lg:px-8 py-10 space-y-8">
      
      <div class="text-center space-y-2">
        <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-white">Pod Fleet Comparison Matrix</h1>
        <p class="text-xs text-white/60">Compare specs, capacities, nightly rates, and add-on options side-by-side.</p>
      </div>

      <div class="glass-card rounded-3xl p-6 border border-white/10 overflow-x-auto">
        <table class="w-full text-left text-xs text-white/80">
          <thead class="bg-white/5 font-mono text-[10px] uppercase text-white/40">
            <tr>
              <th class="p-4 w-48">Feature / Spec</th>
              @for (pod of pods; track pod.id) {
                <th class="p-4 min-w-[200px] text-center border-l border-white/10">
                  <div class="font-display font-bold text-white text-sm capitalize">{{ pod.title }}</div>
                  <div class="text-aurora-400 font-bold font-mono mt-0.5">$\{{ pod.pricing.nightlyRateCents / 100 }}/night</div>
                </th>
              }
            </tr>
          </thead>
          <tbody class="divide-y divide-white/10">
            <tr>
              <td class="p-4 font-bold text-white">Category</td>
              @for (pod of pods; track pod.id) {
                <td class="p-4 text-center border-l border-white/10 uppercase font-mono text-aurora-400 text-[10px]">{{ pod.category }}</td>
              }
            </tr>
            <tr>
              <td class="p-4 font-bold text-white">Max Guests</td>
              @for (pod of pods; track pod.id) {
                <td class="p-4 text-center border-l border-white/10 font-bold text-white">{{ pod.capacity }} Guests</td>
              }
            </tr>
            <tr>
              <td class="p-4 font-bold text-white">Diameter / Height</td>
              @for (pod of pods; track pod.id) {
                <td class="p-4 text-center border-l border-white/10">{{ pod.dimensions.diameterMeters }}m Ø x {{ pod.dimensions.heightMeters }}m H</td>
              }
            </tr>
            <tr>
              <td class="p-4 font-bold text-white">Delivery Radius</td>
              @for (pod of pods; track pod.id) {
                <td class="p-4 text-center border-l border-white/10">{{ pod.deliveryRadiusKm }} km</td>
              }
            </tr>
            <tr>
              <td class="p-4 font-bold text-white">Rating</td>
              @for (pod of pods; track pod.id) {
                <td class="p-4 text-center border-l border-white/10 text-solar-400 font-bold">{{ pod.rating }} ★ ({{ pod.reviewCount }})</td>
              }
            </tr>
            <tr>
              <td class="p-4 font-bold text-white">Action</td>
              @for (pod of pods; track pod.id) {
                <td class="p-4 text-center border-l border-white/10">
                  <a [routerLink]="['/pods', pod.slug]" class="btn-primary text-[10px] px-3 py-1.5 inline-block">Configure & Book</a>
                </td>
              }
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  `
})
export class CompareComponent {
  public convex = inject(ConvexService);
  public pods = this.convex.activePods();
}
