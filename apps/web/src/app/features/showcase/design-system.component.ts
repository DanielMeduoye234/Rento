import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-design-system',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 lg:px-8 py-10 space-y-10">
      
      <div>
        <span class="text-xs font-mono uppercase text-aurora-400">UI & Art Direction</span>
        <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-white">RENTO Design Tokens & Component System</h1>
      </div>

      <!-- Palette -->
      <div class="space-y-4">
        <h3 class="font-display font-bold text-xl text-white">Color Palette Tokens</h3>
        
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div class="glass-card p-4 rounded-xl space-y-2 border border-white/10">
            <div class="w-full h-16 rounded-lg bg-obsidian-950 border border-white/20"></div>
            <div class="font-mono text-xs font-bold text-white">Obsidian Night</div>
            <div class="font-mono text-[10px] text-white/50">#06080C</div>
          </div>

          <div class="glass-card p-4 rounded-xl space-y-2 border border-white/10">
            <div class="w-full h-16 rounded-lg bg-ivory-50 text-obsidian-950 p-2 font-bold text-xs">Warm Ivory</div>
            <div class="font-mono text-xs font-bold text-white">Warm Ivory</div>
            <div class="font-mono text-[10px] text-white/50">#FDFBF7</div>
          </div>

          <div class="glass-card p-4 rounded-xl space-y-2 border border-white/10">
            <div class="w-full h-16 rounded-lg bg-aurora-500 shadow-glow-aurora"></div>
            <div class="font-mono text-xs font-bold text-white">Aurora Mint</div>
            <div class="font-mono text-[10px] text-white/50">#10B981</div>
          </div>

          <div class="glass-card p-4 rounded-xl space-y-2 border border-white/10">
            <div class="w-full h-16 rounded-lg bg-solar-500 shadow-glow-solar"></div>
            <div class="font-mono text-xs font-bold text-white">Solar Amber</div>
            <div class="font-mono text-[10px] text-white/50">#F59E0B</div>
          </div>
        </div>
      </div>

      <!-- Component Buttons Showcase -->
      <div class="space-y-4">
        <h3 class="font-display font-bold text-xl text-white">Interactive Buttons</h3>
        <div class="flex flex-wrap gap-4 items-center">
          <button class="btn-primary text-xs">Primary Aurora Button</button>
          <button class="btn-secondary text-xs">Secondary Glass Button</button>
          <button class="btn-primary text-xs bg-gradient-to-r from-solar-500 to-solar-600 text-obsidian-950">Solar Amber Partner Button</button>
        </div>
      </div>

    </div>
  `
})
export class DesignSystemComponent {}
