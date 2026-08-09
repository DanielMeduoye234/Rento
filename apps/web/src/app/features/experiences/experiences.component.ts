import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-experiences',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-7xl mx-auto px-4 lg:px-8 py-12 space-y-10">
      <div class="text-center space-y-2">
        <span class="text-xs font-mono uppercase text-aurora-400">Curated Occasions</span>
        <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-white">Extraordinary Experiences</h1>
        <p class="text-xs sm:text-sm text-white/60 max-w-lg mx-auto">Discover pods tailored for celestial stargazing nights, wellness retreats, remote work, and marriage proposals.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="glass-card p-8 rounded-3xl border border-white/10 space-y-4">
          <span class="text-xs font-mono uppercase text-aurora-400">01 / Stargazing</span>
          <h3 class="font-display font-bold text-2xl text-white">Alpine Celestial Domes</h3>
          <p class="text-xs text-white/70 leading-relaxed">Observe deep-sky constellations through 360° clear aviation-grade acrylic canopy domes with automated skyward telescopes.</p>
          <a routerLink="/pods/aurora-glass-sanctuary" class="btn-primary text-xs px-5 py-2 inline-block">Explore the glass sanctuary</a>
        </div>

        <div class="glass-card p-8 rounded-3xl border border-white/10 space-y-4">
          <span class="text-xs font-mono uppercase text-solar-400">02 / Wellness</span>
          <h3 class="font-display font-bold text-2xl text-white">Mobile Sauna & Hydrotherapy</h3>
          <p class="text-xs text-white/70 leading-relaxed">Experience Nordic thermal contrast therapy with private wood-fired red-cedar sauna decks and cold plunge soaking tubs.</p>
          <a routerLink="/pods/obsidian-cliff-villa" class="btn-primary text-xs px-5 py-2 inline-block">Explore the cliff villa</a>
        </div>
      </div>
    </div>
  `
})
export class ExperiencesComponent {}
