import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ConvexService } from '../../core/services/convex-mock.service';
import { PodCardComponent } from '../../shared/components/pod-card/pod-card.component';
import { PodProduct } from '@rento/shared';

@Component({
  selector: 'app-explore',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, PodCardComponent],
  template: `
    <div class="max-w-7xl mx-auto px-4 lg:px-8 py-10 space-y-8">
      
      <!-- Catalog Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-ivory-50">Explore remarkable stays</h1>
          <p class="text-xs sm:text-sm text-white/60 mt-1">Inspect the rooms, understand the floor plan, and reserve with confidence.</p>
        </div>
        <div class="flex items-center gap-2">
          <button (click)="viewMode = 'grid'" [class.btn-primary]="viewMode === 'grid'" [class.btn-secondary]="viewMode !== 'grid'" class="text-xs px-3 py-1.5 flex items-center gap-1">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
            Grid
          </button>
          <button (click)="viewMode = 'map'" [class.btn-primary]="viewMode === 'map'" [class.btn-secondary]="viewMode !== 'map'" class="text-xs px-3 py-1.5 flex items-center gap-1">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>
            Map Split
          </button>
        </div>
      </div>

      <!-- Search & Filters Toolbar -->
      <div class="glass-panel p-4 rounded-2xl border border-white/10 space-y-4">
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <!-- Search text -->
          <div>
            <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">Search Keywords</label>
            <input [(ngModel)]="searchQuery" (ngModelChange)="applyFilters()" placeholder="Search title, city, feature..." class="w-full glass-input rounded-xl px-3 py-2 text-xs" />
          </div>

          <!-- Category Filter -->
          <div>
            <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">Category</label>
            <select [(ngModel)]="selectedCategory" (ngModelChange)="applyFilters()" class="w-full glass-input rounded-xl px-3 py-2 text-xs bg-obsidian-900">
              <option value="all">All Categories</option>
              <option value="cliffside-villa">Cliffside villas</option>
              <option value="glass-sanctuary">Glass sanctuaries</option>
            </select>
          </div>

          <!-- Guest Capacity -->
          <div>
            <label class="block text-[10px] font-mono text-white/40 uppercase mb-1">Minimum Capacity</label>
            <select [(ngModel)]="minCapacity" (ngModelChange)="applyFilters()" class="w-full glass-input rounded-xl px-3 py-2 text-xs bg-obsidian-900">
              <option [ngValue]="1">Any Guests</option>
              <option [ngValue]="2">2+ Guests</option>
              <option [ngValue]="3">3+ Guests</option>
              <option [ngValue]="4">4+ Guests</option>
            </select>
          </div>

          <!-- Max Price Slider -->
          <div>
            <div class="flex justify-between text-[10px] font-mono text-white/40 uppercase mb-1">
              <span>Max Nightly Rate</span>
              <span class="text-aurora-400 font-bold">$\{{ maxPrice }}</span>
            </div>
            <input type="range" min="1000" max="2500" step="50" [(ngModel)]="maxPrice" (ngModelChange)="applyFilters()" class="w-full accent-aurora-400 cursor-pointer" />
          </div>
        </div>

      </div>

      <!-- Fleet Grid or Map Split -->
      @if (filteredPods.length > 0) {
        @if (viewMode === 'grid') {
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            @for (pod of filteredPods; track pod.id) {
              <app-pod-card [pod]="pod"></app-pod-card>
            }
          </div>
        } @else {
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <!-- Pod List -->
            <div class="lg:col-span-7 space-y-6">
              @for (pod of filteredPods; track pod.id) {
                <div class="glass-card p-4 rounded-2xl border border-white/10 flex flex-col sm:flex-row gap-4">
                  <div class="w-full sm:w-48 h-36 bg-obsidian-900 rounded-xl overflow-hidden shrink-0">
                    <img [src]="pod.media[0].url" [alt]="pod.title" class="w-full h-full object-cover" />
                  </div>
                  <div class="flex-grow flex flex-col justify-between">
                    <div>
                      <span class="text-[10px] font-mono uppercase text-aurora-400 bg-aurora-500/10 px-2 py-0.5 rounded border border-aurora-500/20">
                        {{ pod.category }}
                      </span>
                      <h3 class="font-display font-bold text-lg text-white mt-1">{{ pod.title }}</h3>
                      <p class="text-xs text-white/60 line-clamp-2 mt-1">{{ pod.tagline }}</p>
                    </div>
                    <div class="flex items-center justify-between mt-3 pt-2 border-t border-white/10">
                      <span class="font-display font-bold text-lg text-white">$\{{ pod.pricing.nightlyRateCents / 100 }}<span class="text-xs font-normal text-white/60">/night</span></span>
                      <a [routerLink]="['/pods', pod.slug]" class="btn-primary text-xs px-4 py-1.5">View property</a>
                    </div>
                  </div>
                </div>
              }
            </div>

            <!-- Simulated Map -->
            <div class="lg:col-span-5 glass-card rounded-2xl p-6 border border-white/10 h-[600px] sticky top-24 flex flex-col justify-between bg-obsidian-900/80">
              <div class="flex items-center justify-between text-xs font-mono text-white/60">
                <span>Interactive Map View</span>
                <span class="text-aurora-400">OpenStreetMap / MapLibre</span>
              </div>

              <!-- Map Pins Visualization -->
              <div class="relative w-full h-full my-4 rounded-xl bg-obsidian-950/90 border border-white/10 overflow-hidden flex items-center justify-center">
                <div class="absolute inset-0 opacity-20 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                @for (pod of filteredPods; track pod.id) {
                  <div class="absolute group cursor-pointer" [style.left.%]="(pod.location.lng + 120) * 1.5" [style.top.%]="(50 - pod.location.lat) * 2">
                    <div class="px-2 py-1 rounded-full bg-aurora-500 text-obsidian-950 font-bold font-mono text-[10px] shadow-glow-aurora group-hover:scale-110 transition-transform">
                      $\{{ pod.pricing.nightlyRateCents / 100 }}
                    </div>
                  </div>
                }
              </div>

              <div class="text-[11px] text-white/40 text-center">
                Showing {{ filteredPods.length }} available properties
              </div>
            </div>
          </div>
        }
      } @else {
        <div class="glass-card p-12 text-center rounded-2xl border border-white/10 space-y-4">
          <h3 class="font-display font-bold text-xl text-white">No properties match these filters</h3>
          <p class="text-xs text-white/60 max-w-md mx-auto">Try clearing search parameters or adjusting capacity and nightly price filters.</p>
          <button (click)="resetFilters()" class="btn-secondary text-xs px-6 py-2">Reset Filters</button>
        </div>
      }

    </div>
  `
})
export class ExploreComponent implements OnInit {
  public convex = inject(ConvexService);
  private route = inject(ActivatedRoute);

  public viewMode: 'grid' | 'map' = 'grid';
  public searchQuery = '';
  public selectedCategory = 'all';
  public minCapacity = 1;
  public maxPrice = 2500;
  public filteredPods: PodProduct[] = [];

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['location']) {
        this.searchQuery = params['location'];
      }
      this.applyFilters();
    });
  }

  applyFilters() {
    let pods = this.convex.activePods();

    if (this.selectedCategory !== 'all') {
      pods = pods.filter(p => p.category === this.selectedCategory);
    }

    if (this.minCapacity > 1) {
      pods = pods.filter(p => p.capacity >= this.minCapacity);
    }

    pods = pods.filter(p => p.pricing.nightlyRateCents <= this.maxPrice * 100);

    if (this.searchQuery.trim().length > 0) {
      const q = this.searchQuery.toLowerCase();
      pods = pods.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.location.city.toLowerCase().includes(q) ||
        p.location.region.toLowerCase().includes(q)
      );
    }

    this.filteredPods = pods;
  }

  resetFilters() {
    this.searchQuery = '';
    this.selectedCategory = 'all';
    this.minCapacity = 1;
    this.maxPrice = 2500;
    this.applyFilters();
  }
}
