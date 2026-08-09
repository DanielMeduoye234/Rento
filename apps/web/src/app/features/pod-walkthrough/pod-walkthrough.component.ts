import { Component, inject, OnInit, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ConvexService } from '../../core/services/convex-mock.service';
import { HouseProperty, RoomNode } from '@rento/shared';

@Component({
  selector: 'app-pod-walkthrough',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (house && activeRoom) {
      <main class="tour-shell relative h-[calc(100svh-65px)] min-h-[680px] overflow-hidden bg-black text-white" [ngClass]="{
        'brightness-105': lightingMode() === 'day',
        'sepia-[0.2] contrast-105': lightingMode() === 'sunset',
        'brightness-90 contrast-125 saturate-150': lightingMode() === 'stargazing'
      }">
        <!-- Room Photo -->
        <img class="tour-shell__photo absolute inset-0 h-full w-full object-cover transition-all duration-700 opacity-90" [src]="activeRoom.thumbnailUrl" [alt]="activeRoom.name + ' at ' + house.title" />
        
        <div class="tour-shell__shade absolute inset-0 z-[3] pointer-events-none bg-gradient-to-t from-black/90 via-transparent to-black/60"></div>

        <!-- Top Header Navigation -->
        <header class="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 p-4 sm:p-6 pointer-events-none">
          <div class="flex items-center gap-3 pointer-events-auto">
            <a [routerLink]="['/pods', house.slug]" class="tour-control inline-flex min-h-11 items-center gap-2 px-4 py-2 text-xs font-semibold backdrop-blur-md bg-black/60 border border-white/20 rounded-full text-white hover:bg-white hover:text-black transition-all">
              <span aria-hidden="true">←</span>
              Property details
            </a>

            <!-- Mini-map Toggle -->
            <button type="button" (click)="showMiniMap.set(!showMiniMap())" class="min-h-11 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold backdrop-blur-md bg-white/10 border border-white/20 rounded-full text-white hover:bg-white/20 transition-all">
              <svg class="w-4 h-4 text-aurora-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>
              <span>{{ showMiniMap() ? 'Hide Floor Plan' : 'Interactive Floor Plan' }}</span>
            </button>
          </div>

          <!-- Controls & Location -->
          <div class="flex items-center gap-3 pointer-events-auto">
            <!-- Lighting Selector -->
            <div class="hidden md:flex items-center gap-1 bg-black/60 backdrop-blur-md p-1 rounded-full border border-white/20 text-xs">
              <button (click)="setLighting('day')" [class.bg-white]="lightingMode() === 'day'" [class.text-black]="lightingMode() === 'day'" class="px-3 py-1 rounded-full transition-colors text-white/70">☀️ Day</button>
              <button (click)="setLighting('sunset')" [class.bg-white]="lightingMode() === 'sunset'" [class.text-black]="lightingMode() === 'sunset'" class="px-3 py-1 rounded-full transition-colors text-white/70">🌅 Sunset</button>
              <button (click)="setLighting('stargazing')" [class.bg-white]="lightingMode() === 'stargazing'" [class.text-black]="lightingMode() === 'stargazing'" class="px-3 py-1 rounded-full transition-colors text-white/70">🌌 Stargazing</button>
            </div>

            <a [routerLink]="['/pods', house.slug, 'configure']" class="btn-primary min-h-11 px-5 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
              <span>Book Stay</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </header>

        <!-- Room Information Box -->
        <section class="absolute left-4 right-4 top-20 z-20 sm:left-6 sm:right-auto sm:top-auto sm:bottom-32 sm:w-[24rem]" aria-live="polite">
          <div class="glass-card backdrop-blur-xl bg-obsidian-950/85 p-5 sm:p-6 border border-white/15 rounded-3xl shadow-2xl">
            <div class="flex items-center justify-between gap-4 text-xs text-white/65">
              <span class="uppercase tracking-widest font-mono text-[10px] text-aurora-400">{{ activeRoom.type }}</span>
              <span class="tabular-nums font-mono text-white/50">{{ activeRoomIndex + 1 }} / {{ house.rooms.length }} Rooms</span>
            </div>
            <h1 class="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">{{ activeRoom.name }}</h1>
            <p class="mt-2 text-xs sm:text-sm leading-relaxed text-white/75">{{ activeRoom.description }}</p>
            
            <div class="mt-4 pt-4 border-t border-white/10">
              <div class="text-[10px] font-mono text-white/50 uppercase mb-2">Room Architectural Highlights</div>
              <ul class="grid gap-2 text-xs text-white/80">
                @for (feature of activeRoom.features; track feature) {
                  <li class="flex items-center gap-2">
                    <span class="h-1.5 w-1.5 rounded-full bg-aurora-400"></span>
                    <span>{{ feature }}</span>
                  </li>
                }
              </ul>
            </div>
          </div>
        </section>

        <!-- Hotspot Connected Navigation Panel -->
        <nav class="absolute right-4 top-[17rem] z-20 w-60 sm:right-6 sm:top-1/2 sm:-translate-y-1/2" aria-label="Connected rooms">
          <div class="glass-card backdrop-blur-xl bg-obsidian-950/85 p-4 border border-white/15 rounded-2xl shadow-2xl">
            <div class="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
              <p class="text-[11px] font-mono uppercase text-aurora-400 font-semibold">Walkway Passages</p>
              <span class="text-[10px] text-white/50 font-mono">{{ activeRoom.hotspots.length }} Connected</span>
            </div>
            <div class="grid gap-2">
              @for (hotspot of activeRoom.hotspots; track hotspot.id) {
                <button 
                  type="button" 
                  (click)="selectRoom(hotspot.targetRoomId)" 
                  class="w-full border border-white/15 bg-white/5 hover:bg-white hover:text-black rounded-xl p-3 text-left transition-all group flex items-center justify-between">
                  <span class="text-xs font-semibold leading-tight">{{ hotspot.label }}</span>
                  <svg class="w-4 h-4 text-aurora-400 group-hover:text-black shrink-0 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </button>
              }
            </div>
          </div>
        </nav>

        <!-- Mini-Map Floor Plan Overlay -->
        @if (showMiniMap()) {
          <div class="absolute right-4 top-20 z-30 w-72 sm:right-6 glass-card p-4 rounded-2xl border border-white/20 bg-obsidian-950/95 shadow-2xl space-y-3 motion-menu-enter">
            <div class="flex items-center justify-between border-b border-white/10 pb-2">
              <span class="text-xs font-mono text-aurora-400 font-bold uppercase">Estate Floor Plan</span>
              <button (click)="showMiniMap.set(false)" class="text-white/50 hover:text-white text-xs">✕</button>
            </div>
            <div class="grid gap-1.5 max-h-60 overflow-y-auto pr-1">
              @for (room of house.rooms; track room.id; let idx = $index) {
                <button 
                  (click)="selectRoom(room.id); showMiniMap.set(false)" 
                  class="w-full text-left p-2 rounded-lg text-xs flex items-center justify-between border transition-all"
                  [ngClass]="activeRoom.id === room.id ? 'bg-aurora-500/20 border-aurora-400' : 'border-white/10 hover:border-white/30'">
                  <div class="flex items-center gap-2">
                    <span class="w-2 h-2 rounded-full" [ngClass]="activeRoom.id === room.id ? 'bg-aurora-400' : 'bg-white/30'"></span>
                    <span class="font-medium text-white/90 truncate">{{ room.name }}</span>
                  </div>
                  <span class="text-[10px] font-mono text-white/50 uppercase">{{ room.type }}</span>
                </button>
              }
            </div>
          </div>
        }

        <!-- Bottom Room Rail -->
        <div class="absolute inset-x-0 bottom-0 z-30 bg-[#080808]/95 border-t border-white/15">
          <div class="flex items-stretch">
            <button type="button" (click)="prevRoom()" [disabled]="activeRoomIndex === 0" class="tour-arrow shrink-0 px-4 sm:px-6 hover:bg-white/10 disabled:opacity-30" aria-label="Previous room">←</button>
            <div class="tour-room-rail flex min-w-0 flex-1 gap-px overflow-x-auto" role="list" aria-label="All rooms in this property">
              @for (room of house.rooms; track room.id; let index = $index) {
                <button type="button" (click)="selectRoom(room.id)" [attr.aria-pressed]="activeRoom.id === room.id" class="tour-room-tab min-w-36 sm:min-w-44 px-3 py-3 text-left border-x border-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" [class.tour-room-tab--active]="activeRoom.id === room.id">
                  <span class="block text-[10px] tabular-nums text-current/55 font-mono">{{ (index + 1).toString().padStart(2, '0') }}</span>
                  <span class="mt-1 block truncate text-xs font-semibold">{{ room.name }}</span>
                </button>
              }
            </div>
            <button type="button" (click)="nextRoom()" [disabled]="activeRoomIndex === house.rooms.length - 1" class="tour-arrow shrink-0 px-4 sm:px-6 hover:bg-white/10 disabled:opacity-30" aria-label="Next room">→</button>
          </div>
        </div>
      </main>
    } @else {
      <main class="grid min-h-[70vh] place-items-center bg-[#050505] px-6 text-center text-white">
        <div><h1 class="font-display text-3xl font-bold">Property unavailable</h1><p class="mt-3 text-white/65">This tour could not be loaded.</p><a routerLink="/explore" class="btn-primary mt-6 inline-flex px-6 py-3">Browse properties</a></div>
      </main>
    }
  `
})
export class PodWalkthroughComponent implements OnInit {
  public convex = inject(ConvexService);
  private route = inject(ActivatedRoute);
  public house: HouseProperty | undefined;
  public activeRoom: RoomNode | undefined;
  public activeRoomIndex = 0;
  public showMiniMap = signal(false);
  public lightingMode = signal<'day' | 'sunset' | 'stargazing'>('sunset');

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    this.house = slug ? this.convex.getHouseBySlug(slug) : undefined;
    const requestedRoom = this.route.snapshot.queryParamMap.get('room');
    const requestedIndex = this.house?.rooms.findIndex(room => room.id === requestedRoom) ?? -1;
    this.activeRoomIndex = requestedIndex >= 0 ? requestedIndex : 0;
    this.activeRoom = this.house?.rooms[this.activeRoomIndex];
  }

  setLighting(mode: 'day' | 'sunset' | 'stargazing'): void {
    this.lightingMode.set(mode);
  }

  selectRoom(roomId: string): void {
    const index = this.house?.rooms.findIndex(room => room.id === roomId) ?? -1;
    if (!this.house || index < 0) return;
    this.activeRoomIndex = index;
    this.activeRoom = this.house.rooms[index];
  }

  nextRoom(): void {
    if (this.house && this.activeRoomIndex < this.house.rooms.length - 1) this.selectRoom(this.house.rooms[this.activeRoomIndex + 1].id);
  }

  prevRoom(): void {
    if (this.house && this.activeRoomIndex > 0) this.selectRoom(this.house.rooms[this.activeRoomIndex - 1].id);
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') this.nextRoom();
    if (event.key === 'ArrowLeft') this.prevRoom();
  }
}

