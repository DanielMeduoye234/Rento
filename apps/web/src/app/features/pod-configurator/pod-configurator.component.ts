import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ConvexService } from '../../core/services/convex-mock.service';
import { PodProduct, PriceQuoteSnapshot, PodConfiguration } from '@rento/shared';

@Component({
  selector: 'app-pod-configurator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    @if (pod) {
      <div class="grid min-h-[calc(100svh-65px)] grid-cols-1 overflow-x-hidden bg-obsidian-950 lg:h-[calc(100svh-65px)] lg:grid-cols-12 lg:overflow-hidden">
        
        <!-- Photorealistic Configurator Stage -->
        <div class="relative h-[min(62svh,38rem)] overflow-hidden bg-obsidian-900 lg:col-span-8 lg:h-full" [ngClass]="{
          'brightness-105 contrast-100': config.lightingPreset === 'aurora-mint',
          'sepia-[0.15] contrast-105': config.lightingPreset === 'solar-amber',
          'brightness-95 contrast-125 saturate-125': config.lightingPreset === 'twilight-violet'
        }">
          <img class="absolute inset-0 h-full w-full object-cover transition-all duration-700" [src]="pod.media[0]?.url || pod.rooms[0]?.thumbnailUrl" [alt]="pod.title" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 pointer-events-none"></div>

          <!-- Top Stage Badges -->
          <div class="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
            <div class="glass-panel px-4 py-2 rounded-full border border-white/10 text-xs font-mono text-white flex items-center gap-2 pointer-events-auto">
              <span class="w-2 h-2 rounded-full bg-aurora-400 animate-pulse"></span>
              <span>Photorealistic Customizer • {{ pod.title }}</span>
            </div>

            <div class="glass-panel px-4 py-2 rounded-full border border-white/10 text-xs font-mono text-aurora-400 capitalize pointer-events-auto">
              {{ config.materialShell }} Finish
            </div>
          </div>

          <!-- Active Add-ons Overlay Badges -->
          <div class="absolute bottom-6 left-6 right-6 z-10 flex flex-wrap gap-2 pointer-events-none">
            <span class="glass-panel px-3 py-1.5 rounded-xl border border-white/15 text-xs font-mono text-white/90">
              🛡️ {{ config.materialShell | titlecase }} Canopy
            </span>
            <span class="glass-panel px-3 py-1.5 rounded-xl border border-white/15 text-xs font-mono text-white/90">
              💡 Preset: {{ config.lightingPreset }}
            </span>
            @if (config.addOns.saunaDome) {
              <span class="glass-panel px-3 py-1.5 rounded-xl border border-aurora-500/30 text-xs font-mono text-aurora-400">
                ♨️ Sauna Dome Add-on
              </span>
            }
            @if (config.addOns.starlink) {
              <span class="glass-panel px-3 py-1.5 rounded-xl border border-aurora-500/30 text-xs font-mono text-aurora-400">
                📡 Off-grid Starlink
              </span>
            }
            @if (config.addOns.plungePool) {
              <span class="glass-panel px-3 py-1.5 rounded-xl border border-aurora-500/30 text-xs font-mono text-aurora-400">
                🌊 Thermal Plunge Pool
              </span>
            }
          </div>
        </div>

        <!-- Right Configuration Controls Sidebar -->
        <div class="glass-card flex h-auto flex-col justify-between space-y-6 border-t border-white/10 p-4 sm:p-6 lg:col-span-4 lg:h-full lg:overflow-y-auto lg:border-l lg:border-t-0">
          
          <div class="space-y-6">
            
            <div>
              <div class="text-xs font-mono text-aurora-400 uppercase tracking-widest">Estate Customizer</div>
              <h2 class="font-display font-extrabold text-2xl text-white">{{ pod.title }}</h2>
              <p class="text-xs text-white/60 mt-1">Configure exterior canopy shell, interior package, lighting ambiance, and modular add-ons.</p>
            </div>

            <!-- Material Shell Swaps -->
            <div class="space-y-2">
              <label class="block text-xs font-mono text-white/80 uppercase">Exterior Canopy Shell</label>
              <div class="grid grid-cols-2 gap-2">
                @for (m of shells; track m.id) {
                  <button 
                    (click)="setShell(m.id)"
                    [ngClass]="{'border-aurora-400 bg-aurora-500/20': config.materialShell === m.id}"
                    class="p-3 rounded-xl border border-white/10 text-left text-xs font-mono transition-all hover:border-white/30 text-white">
                    <div class="font-bold capitalize">{{ m.name }}</div>
                    <div class="text-[10px] text-white/50 mt-0.5">{{ m.desc }}</div>
                  </button>
                }
              </div>
            </div>

            <!-- Ambiance Lighting Presets -->
            <div class="space-y-2">
              <label class="block text-xs font-mono text-white/80 uppercase">Ambiance Atmosphere Preset</label>
              <div class="grid grid-cols-3 gap-2">
                @for (l of lightingPresets; track l.id) {
                  <button 
                    (click)="setLighting(l.id)"
                    [ngClass]="{'border-aurora-400 bg-aurora-500/20': config.lightingPreset === l.id}"
                    class="p-2.5 rounded-xl border border-white/10 text-center text-xs font-mono transition-all hover:border-white/30 text-white">
                    <div class="font-bold text-xs">{{ l.name }}</div>
                  </button>
                }
              </div>
            </div>

            <!-- Modular Add-Ons -->
            <div class="space-y-3">
              <label class="block text-xs font-mono text-white/80 uppercase">Modular Add-Ons</label>
              
              <label class="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-white/5 cursor-pointer hover:border-white/30 text-xs">
                <div>
                  <div class="font-bold text-white">Cedar Sauna Dome</div>
                  <div class="text-[10px] text-white/50">+$120/night</div>
                </div>
                <input type="checkbox" [(ngModel)]="config.addOns.saunaDome" (change)="recalculate()" class="rounded bg-obsidian-900 border-white/20 text-aurora-500 focus:ring-aurora-400">
              </label>

              <label class="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-white/5 cursor-pointer hover:border-white/30 text-xs">
                <div>
                  <div class="font-bold text-white">Starlink Satellite High-Speed Wi-Fi</div>
                  <div class="text-[10px] text-white/50">+$45/night</div>
                </div>
                <input type="checkbox" [(ngModel)]="config.addOns.starlink" (change)="recalculate()" class="rounded bg-obsidian-900 border-white/20 text-aurora-500 focus:ring-aurora-400">
              </label>

              <label class="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-white/5 cursor-pointer hover:border-white/30 text-xs">
                <div>
                  <div class="font-bold text-white">Thermal Plunge Pool</div>
                  <div class="text-[10px] text-white/50">+$180/night</div>
                </div>
                <input type="checkbox" [(ngModel)]="config.addOns.plungePool" (change)="recalculate()" class="rounded bg-obsidian-900 border-white/20 text-aurora-500 focus:ring-aurora-400">
              </label>
            </div>

          </div>

          <!-- Checkout & Pricing Footbar -->
          <div class="pt-4 border-t border-white/10 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-[10px] font-mono text-white/40 uppercase">Total Estimated Quote</div>
                <div class="font-display font-extrabold text-2xl text-aurora-400 font-mono">$\{{ quote ? (quote.grandTotalCents / 100) : (pod.pricing.nightlyRateCents * 3 / 100) }}</div>
              </div>
              <div class="text-right text-xs text-white/60 font-mono">
                3 Nights Included
              </div>
            </div>

            <button (click)="proceedToHold()" class="w-full btn-primary py-3 text-xs font-bold uppercase tracking-wider">
              Reserve Estate Stay →
            </button>
          </div>

        </div>

      </div>
    }
  `
})
export class PodConfiguratorComponent implements OnInit {
  public convex = inject(ConvexService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  public pod: PodProduct | undefined;
  public quote: PriceQuoteSnapshot | undefined;

  public config: PodConfiguration = {
    id: 'cfg_' + Math.random().toString(36).substring(2, 7),
    podId: '',
    podSlug: '',
    materialShell: 'obsidian-glass',
    interiorPackage: 'scandi-minimal',
    bedLayout: 'queen-suite',
    lightingPreset: 'solar-amber',
    climatePackage: 'all-season-heat-pump',
    addOns: {
      saunaDome: false,
      starlink: true,
      offGridBattery: false,
      plungePool: false
    },
    createdAt: new Date().toISOString()
  };

  public shells = [
    { id: 'obsidian-glass', name: 'Obsidian Glass', desc: 'Deep smoked mirror finish' },
    { id: 'matte-titanium', name: 'Matte Titanium', desc: 'Space-age metallic coat' },
    { id: 'charred-timber', name: 'Shou Sugi Ban', desc: 'Japanese charred cedar' },
    { id: 'mirrored-chroma', name: 'Chroma Mirror', desc: 'Landscape reflection' }
  ];

  public lightingPresets = [
    { id: 'aurora-mint', name: 'Aurora Mint' },
    { id: 'solar-amber', name: 'Solar Amber' },
    { id: 'twilight-violet', name: 'Twilight Violet' }
  ];

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.pod = this.convex.getPodBySlug(slug);
      if (this.pod) {
        this.config.podId = this.pod.id;
        this.config.podSlug = this.pod.slug;
        this.recalculate();
      }
    }
  }

  setShell(shellId: string) {
    this.config.materialShell = shellId as any;
    this.recalculate();
  }

  setLighting(presetId: string) {
    this.config.lightingPreset = presetId as any;
    this.recalculate();
  }

  recalculate() {
    if (this.pod) {
      this.quote = this.convex.calculateQuote(this.pod, this.config, '2026-09-10', '2026-09-13');
    }
  }

  proceedToHold() {
    if (this.pod) {
      this.convex.createHold(this.pod, this.config, '2026-09-10', '2026-09-13', 2);
      this.router.navigate(['/booking', this.config.id, 'review']);
    }
  }
}
