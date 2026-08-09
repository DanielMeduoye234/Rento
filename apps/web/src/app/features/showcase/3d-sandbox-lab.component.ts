import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConvexService } from '../../core/services/convex-mock.service';

@Component({
  selector: 'app-3d-sandbox-lab',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 lg:px-8 py-10 space-y-8 text-white">
      
      <div class="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <span class="text-xs font-mono uppercase text-aurora-400">Design & Telemetry Sandbox</span>
          <h1 class="font-display font-extrabold text-3xl">Design System & Architecture Showcase</h1>
        </div>
        <div class="px-3 py-1 rounded-full text-xs font-mono bg-aurora-500/10 text-aurora-400 border border-aurora-500/20">
          Photorealistic Rendering Engine
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        @for (house of convex.houses(); track house.id) {
          <div class="glass-card p-5 rounded-3xl border border-white/10 space-y-4">
            <img [src]="house.media[0]?.url" [alt]="house.title" class="w-full h-48 object-cover rounded-2xl border border-white/10" />
            <div>
              <div class="text-[10px] font-mono text-aurora-400 uppercase tracking-widest">{{ house.category }}</div>
              <h3 class="font-display font-bold text-lg text-white mt-1">{{ house.title }}</h3>
              <p class="text-xs text-white/60 line-clamp-2 mt-1">{{ house.description }}</p>
            </div>
            <div class="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span class="text-white/50">{{ house.rooms.length }} Navigable Rooms</span>
              <span class="text-solar-400 font-bold font-mono">$\{{ house.pricing.nightlyRateCents / 100 }}/night</span>
            </div>
          </div>
        }
      </div>

    </div>
  `
})
export class SandboxLabComponent {
  public convex = inject(ConvexService);
}
