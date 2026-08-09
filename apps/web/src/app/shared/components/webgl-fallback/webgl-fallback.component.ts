import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-webgl-fallback',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="glass-card p-6 rounded-2xl border border-white/10 text-center space-y-4 max-w-lg mx-auto my-8">
      <div class="w-12 h-12 rounded-full bg-solar-500/10 border border-solar-500/20 text-solar-400 mx-auto flex items-center justify-center">
        <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <div>
        <h4 class="font-display font-semibold text-lg text-white">Interactive 2D View Active</h4>
        <p class="text-xs text-white/60 mt-1 leading-relaxed">
          {{ message || 'WebGL 3D graphics hardware acceleration is restricted or prefers reduced motion. All pod features, pricing options, and booking functionality remain 100% operational in 2D mode.' }}
        </p>
      </div>
    </div>
  `
})
export class WebGlFallbackComponent {
  @Input() message?: string;
}
