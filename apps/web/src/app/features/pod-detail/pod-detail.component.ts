import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ConvexService } from '../../core/services/convex-mock.service';
import { PodProduct, PodConfiguration, PriceQuoteSnapshot } from '@rento/shared';

@Component({
  selector: 'app-pod-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    @if (pod) {
      <div class="max-w-7xl mx-auto px-4 lg:px-8 py-10 space-y-10">
        
        <!-- Breadcrumb & Title -->
        <div class="space-y-2">
          <div class="flex items-center gap-2 text-xs font-mono text-white/50">
            <a routerLink="/explore" class="hover:text-aurora-400">Properties</a>
            <span>/</span>
            <span class="text-aurora-400 capitalize">{{ pod.category }}</span>
            <span>/</span>
            <span class="text-white/80">{{ pod.title }}</span>
          </div>
          
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-ivory-50">{{ pod.title }}</h1>
              <p class="text-sm text-white/70 mt-1">{{ pod.tagline }}</p>
            </div>
            
            <div class="flex items-center gap-3">
              <a [routerLink]="['/pods', pod.slug, 'configure']" class="btn-secondary text-xs px-4 py-2 flex items-center gap-2">
                <svg class="w-4 h-4 text-aurora-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 4a2 2 0 114 0v1a2 2 0 01-2 2 2 2 0 01-2-2V4zM4 7a2 2 0 114 0v1a2 2 0 01-2 2 2 2 0 01-2-2V7zM17 11a2 2 0 114 0v1a2 2 0 01-2 2 2 2 0 01-2-2v-1z"/></svg>
                <span>Plan your stay</span>
              </a>
              <a [routerLink]="['/pods', pod.slug, 'walkthrough']" class="btn-secondary text-xs px-4 py-2 flex items-center gap-2">
                <svg class="w-4 h-4 text-solar-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                <span>Virtual 3D Walkthrough</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Photorealistic Stage & Selected Photo -->
        <div class="glass-card rounded-3xl overflow-hidden border border-white/10 relative h-[480px]">
          <img class="absolute inset-0 h-full w-full object-cover transition-all duration-700" [src]="activeMediaUrl() || pod.media[0].url" [alt]="pod.title" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none"></div>
          
          <div class="absolute bottom-4 left-4 z-10 flex items-center gap-2 bg-obsidian-950/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full text-xs font-mono text-white/80">
            <span class="w-2 h-2 rounded-full bg-aurora-400 animate-pulse"></span>
            <span>Photorealistic Estate View • {{ pod.title }}</span>
          </div>
        </div>

        <!-- Property Photo & Room Gallery Rail -->
        <div class="space-y-3">
          <div class="flex items-center justify-between text-xs font-mono text-white/60">
            <span class="uppercase tracking-widest text-aurora-400 font-bold">Property Photography & Room Tours</span>
            <span>Click any room photo to view</span>
          </div>
          
          <div class="flex items-center gap-3 overflow-x-auto pb-2 pr-2">
            @for (m of pod.media; track m.id) {
              <button 
                type="button" 
                (click)="activeMediaUrl.set(m.url)" 
                class="relative shrink-0 w-32 h-20 rounded-xl overflow-hidden border-2 transition-all group"
                [ngClass]="activeMediaUrl() === m.url ? 'border-aurora-400 ring-2 ring-aurora-400/40' : 'border-white/15 opacity-70 hover:opacity-100'">
                <img [src]="m.url" [alt]="m.alt" class="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <span class="absolute bottom-1 left-1 bg-black/80 px-1.5 py-0.5 text-[9px] font-semibold rounded text-white">Main</span>
              </button>
            }

            @for (room of pod.rooms; track room.id) {
              <button 
                type="button" 
                (click)="activeMediaUrl.set(room.thumbnailUrl)" 
                class="relative shrink-0 w-32 h-20 rounded-xl overflow-hidden border-2 transition-all group"
                [ngClass]="activeMediaUrl() === room.thumbnailUrl ? 'border-aurora-400 ring-2 ring-aurora-400/40' : 'border-white/15 opacity-70 hover:opacity-100'">
                <img [src]="room.thumbnailUrl" [alt]="room.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <span class="absolute bottom-1 left-1 bg-black/80 px-1.5 py-0.5 text-[9px] font-semibold rounded text-white/90 truncate max-w-[110px]">{{ room.name }}</span>
              </button>
            }
          </div>
        </div>

        <!-- Content Grid & Sticky Booking Widget -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          <!-- Main Information -->
          <div class="lg:col-span-8 space-y-8">
            
            <!-- Host & Location Info -->
            <div class="glass-card p-6 rounded-2xl border border-white/10 flex items-center justify-between">
              <div class="flex items-center gap-4">
                <img [src]="pod.host.avatarUrl" [alt]="pod.host.name" class="w-12 h-12 rounded-full object-cover border border-aurora-500/30" />
                <div>
                  <div class="font-display font-bold text-white text-base">Hosted by {{ pod.host.name }}</div>
                  <div class="text-xs text-white/60">Superhost • Rating {{ pod.host.rating }}★ • {{ pod.host.joinedDate }}</div>
                </div>
              </div>
              <div class="text-right">
                <span class="text-xs font-mono text-aurora-400 bg-aurora-500/10 px-3 py-1 rounded-full border border-aurora-500/20">
                  {{ pod.location.city }}, {{ pod.location.region }}
                </span>
              </div>
            </div>

            <!-- Description -->
            <div class="glass-card p-6 rounded-2xl border border-white/10 space-y-3">
              <h3 class="font-display font-bold text-xl text-white">About this property</h3>
              <p class="text-sm text-white/70 leading-relaxed font-normal">{{ pod.description }}</p>
            </div>

            <!-- Key Specifications -->
            <div class="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
              <h3 class="font-display font-bold text-xl text-white">Specifications & Dimensions</h3>
              
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div class="p-3 bg-white/5 rounded-xl border border-white/10">
                  <div class="text-[10px] font-mono text-white/40 uppercase">Bedrooms</div>
                  <div class="font-display font-bold text-lg text-aurora-400 mt-0.5">{{ pod.bedrooms }}</div>
                </div>
                <div class="p-3 bg-white/5 rounded-xl border border-white/10">
                  <div class="text-[10px] font-mono text-white/40 uppercase">Bathrooms</div>
                  <div class="font-display font-bold text-lg text-solar-400 mt-0.5">{{ pod.bathrooms }}</div>
                </div>
                <div class="p-3 bg-white/5 rounded-xl border border-white/10">
                  <div class="text-[10px] font-mono text-white/40 uppercase">Interior</div>
                  <div class="font-display font-bold text-lg text-ivory-50 mt-0.5">{{ pod.squareFeet }} ft²</div>
                </div>
                <div class="p-3 bg-white/5 rounded-xl border border-white/10">
                  <div class="text-[10px] font-mono text-white/40 uppercase">Guests</div>
                  <div class="font-display font-bold text-lg text-white mt-0.5">{{ pod.capacity }}</div>
                </div>
              </div>
            </div>

            <!-- Amenities -->
            <div class="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
              <h3 class="font-display font-bold text-xl text-white">Amenities & Features</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                @for (a of pod.amenities; track a.id) {
                  <div class="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10 text-xs text-white/90">
                    <span class="w-2 h-2 rounded-full bg-aurora-400"></span>
                    <span>{{ a.name }}</span>
                  </div>
                }
              </div>
            </div>

          </div>

          <!-- Sticky Booking Card -->
          <div class="lg:col-span-4">
            <div class="glass-card p-6 rounded-3xl border border-aurora-500/30 sticky top-24 space-y-6 shadow-2xl bg-obsidian-900/90">
              
              <div class="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div class="text-xs text-white/40">Nightly Rate</div>
                  <div class="font-display font-extrabold text-2xl text-white">$\{{ pod.pricing.nightlyRateCents / 100 }}<span class="text-xs font-normal text-white/60"> / night</span></div>
                </div>
                <div class="text-right">
                  <div class="flex items-center gap-1 text-xs font-mono text-solar-400">
                    <span>{{ pod.rating }}★</span>
                    <span class="text-white/40">({{ pod.reviewCount }})</span>
                  </div>
                </div>
              </div>

              <!-- Reservation Inputs -->
              <div class="space-y-4">
                <div class="grid grid-cols-2 gap-2">
                  <div>
                    <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">Check-in</label>
                    <input type="date" [(ngModel)]="startDate" (change)="updateQuote()" class="w-full glass-input rounded-xl px-3 py-2 text-xs" />
                  </div>
                  <div>
                    <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">Check-out</label>
                    <input type="date" [(ngModel)]="endDate" (change)="updateQuote()" class="w-full glass-input rounded-xl px-3 py-2 text-xs" />
                  </div>
                </div>

                <div>
                  <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">Guests</label>
                  <select [(ngModel)]="guests" class="w-full glass-input rounded-xl px-3 py-2 text-xs bg-obsidian-950">
                    @for (g of [1,2,3,4]; track g) {
                      <option [ngValue]="g">{{ g }} Guest{{ g > 1 ? 's' : '' }}</option>
                    }
                  </select>
                </div>
              </div>

              <!-- Pricing Breakdown -->
              @if (quote) {
                <div class="space-y-2 text-xs border-t border-white/10 pt-4 text-white/80">
                  <div class="flex justify-between">
                    <span>$\{{ pod.pricing.nightlyRateCents / 100 }} x {{ quote.nights }} nights</span>
                    <span>$\{{ quote.nightsSubtotalCents / 100 }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Site Delivery & Logistics</span>
                    <span>$\{{ quote.deliveryFeeCents / 100 }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Setup & Calibration</span>
                    <span>$\{{ quote.setupFeeCents / 100 }}</span>
                  </div>
                  <div class="flex justify-between font-bold text-white text-sm pt-2 border-t border-white/10">
                    <span>Estimated Total</span>
                    <span class="text-aurora-400">$\{{ quote.grandTotalCents / 100 }}</span>
                  </div>
                </div>
              }

              <button (click)="startHoldAndBook()" class="btn-primary w-full py-3.5 text-sm font-semibold rounded-xl flex items-center justify-center gap-2">
                <span>Hold & Continue Checkout</span>
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </button>

            </div>
          </div>

        </div>

      </div>
    }
  `
})
export class PodDetailComponent implements OnInit {
  public convex = inject(ConvexService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  public pod: PodProduct | undefined;
  public activeMediaUrl = signal<string | null>(null);
  public startDate = '2026-09-10';
  public endDate = '2026-09-13';
  public guests = 2;
  public quote: PriceQuoteSnapshot | undefined;

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.pod = this.convex.getPodBySlug(slug);
      if (this.pod) {
        this.activeMediaUrl.set(this.pod.media[0]?.url || this.pod.rooms[0]?.thumbnailUrl || null);
        this.updateQuote();
      }
    }
  }

  updateQuote() {
    if (this.pod) {
      const config: PodConfiguration = {
        id: 'cfg_temp',
        podId: this.pod.id,
        podSlug: this.pod.slug,
        materialShell: this.pod.configDefaults.materialShell,
        interiorPackage: this.pod.configDefaults.interiorPackage,
        bedLayout: this.pod.configDefaults.bedLayout,
        lightingPreset: this.pod.configDefaults.lightingPreset,
        climatePackage: this.pod.configDefaults.climatePackage,
        addOns: this.pod.configDefaults.addOns,
        createdAt: new Date().toISOString()
      };
      this.quote = this.convex.calculateQuote(this.pod, config, this.startDate, this.endDate);
    }
  }

  startHoldAndBook() {
    if (this.pod) {
      const config: PodConfiguration = {
        id: 'cfg_' + Math.random().toString(36).substring(2, 8),
        podId: this.pod.id,
        podSlug: this.pod.slug,
        materialShell: this.pod.configDefaults.materialShell,
        interiorPackage: this.pod.configDefaults.interiorPackage,
        bedLayout: this.pod.configDefaults.bedLayout,
        lightingPreset: this.pod.configDefaults.lightingPreset,
        climatePackage: this.pod.configDefaults.climatePackage,
        addOns: this.pod.configDefaults.addOns,
        createdAt: new Date().toISOString()
      };

      const hold = this.convex.createHold(this.pod, config, this.startDate, this.endDate, this.guests);
      this.router.navigate(['/booking', config.id, 'review']);
    }
  }
}
