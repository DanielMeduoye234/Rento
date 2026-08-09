import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConvexService } from '../../core/services/convex-mock.service';
import { PodCardComponent } from '../../shared/components/pod-card/pod-card.component';
import { HouseProperty, RENTO_POSITIONING, RoomNode } from '@rento/shared';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, PodCardComponent],
  template: `
    <main class="min-h-screen bg-[#050505] text-white selection:bg-[#c7763e] selection:text-white">
      @if (house && activeRoom) {
        <section class="hero-stage relative min-h-[760px] h-[calc(100svh-65px)] overflow-hidden border-b border-white/15" aria-labelledby="hero-title">
          <img
            class="hero-stage__photo absolute inset-0 h-full w-full object-cover transition-opacity duration-700 opacity-90"
            [src]="activeRoom.thumbnailUrl"
            [alt]="activeRoom.name + ' at ' + house.title"
            fetchpriority="high"
          />
          <div class="hero-stage__vignette absolute inset-0 z-[3] pointer-events-none bg-gradient-to-t from-black/90 via-black/30 to-black/60"></div>

          <div class="absolute inset-x-0 top-[9%] z-10 px-5 sm:px-8 pointer-events-none">
            <div class="max-w-[88rem] mx-auto flex items-start justify-between gap-8">
              <div class="max-w-[48rem]">
                <p class="hero-kicker mb-5 font-mono text-xs uppercase tracking-widest text-aurora-400 font-semibold">{{ positioning }}</p>
                <h1 id="hero-title" class="font-display font-bold text-[clamp(3rem,8vw,5.75rem)] text-white leading-[0.92] tracking-[-0.035em] text-balance">Walk in before<br class="hidden sm:block" /> you check in.</h1>
                <p class="mt-6 max-w-[36rem] text-base sm:text-lg text-white/85 leading-relaxed text-pretty">Follow a four-stop route from the front door to the primary suite. Each stop is a real room, connected through an interactive photorealistic tour.</p>
              </div>
              <div class="hidden lg:block max-w-52 text-right text-sm text-white/70 leading-6">
                <span class="block text-white font-semibold">{{ house.title }}</span>
                {{ house.location.city }}, {{ house.location.region }}
              </div>
            </div>
          </div>

          <div class="absolute inset-x-0 bottom-0 z-20 px-4 sm:px-8 pb-5 sm:pb-8">
            <div class="max-w-[88rem] mx-auto grid gap-4 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-end">
              <div class="room-journey bg-[#0b0b0b]/95 border border-white/20 p-3 sm:p-4 rounded-2xl backdrop-blur-xl">
                <div class="flex items-end justify-between gap-4 px-1 pb-3">
                  <div aria-live="polite">
                    <p class="text-xs text-white/60">Four-step arrival route</p>
                    <p class="mt-1 text-base font-semibold text-white">{{ activeRoom.name }}</p>
                  </div>
                  <p class="text-xs tabular-nums font-mono text-aurora-400">{{ (activeRoomIndex + 1).toString().padStart(2, '0') }} / 04</p>
                </div>

                <div class="grid grid-cols-4 gap-1.5 sm:gap-2" role="list" aria-label="Arrival route">
                  @for (room of heroRooms; track room.id; let index = $index) {
                    <button
                      type="button"
                      (click)="selectRoom(room.id)"
                      [attr.aria-pressed]="activeRoom.id === room.id"
                      class="arrival-step group min-h-16 sm:min-h-20 p-2 sm:p-3 text-left border rounded-xl transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                      [class.arrival-step--active]="activeRoom.id === room.id"
                    >
                      <span class="block text-[10px] tabular-nums font-mono text-current/60">0{{ index + 1 }}</span>
                      <span class="mt-3 block truncate text-[11px] sm:text-sm font-semibold">{{ shortRoomName(room) }}</span>
                    </button>
                  }
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-3 xl:justify-end">
                <a [routerLink]="['/pods', house.slug, 'walkthrough']" class="btn-primary px-6 py-3 text-sm font-bold uppercase tracking-wider">Explore all {{ house.rooms.length }} rooms →</a>
                <a routerLink="/explore" class="btn-secondary px-6 py-3 text-sm">Browse properties</a>
              </div>
            </div>
          </div>
        </section>

        <section class="room-gallery max-w-[88rem] mx-auto px-4 sm:px-8 py-20 sm:py-28" aria-labelledby="rooms-title">
          <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10 sm:mb-14">
            <div>
              <h2 id="rooms-title" class="font-display font-bold text-[clamp(2.25rem,5vw,4.5rem)] leading-none tracking-[-0.035em]">The whole house,<br />room by room.</h2>
            </div>
            <p class="max-w-md text-sm sm:text-base text-white/65 leading-relaxed">Eight connected spaces form one navigable floor plan. Start with the arrival route, then branch into the gallery, bath suite, library, and terrace.</p>
          </div>

          <div class="room-gallery__grid">
            @for (room of house.rooms; track room.id; let index = $index) {
              <button type="button" class="room-gallery__item group text-left" [class.room-gallery__item--wide]="index === 0 || index === 5" [routerLink]="['/pods', house.slug, 'walkthrough']" [queryParams]="{ room: room.id }">
                <div class="relative overflow-hidden bg-[#111] rounded-xl">
                  <img class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" [src]="room.thumbnailUrl" [alt]="room.name" loading="lazy" />
                  <span class="absolute left-3 top-3 bg-black/80 px-2.5 py-1 text-[11px] font-mono text-white rounded">{{ (index + 1).toString().padStart(2, '0') }}</span>
                </div>
                <div class="flex items-start justify-between gap-4 pt-3">
                  <div><h3 class="font-semibold text-base text-white">{{ room.name }}</h3><p class="mt-1 line-clamp-2 text-sm leading-relaxed text-white/55">{{ room.description }}</p></div>
                  <span aria-hidden="true" class="text-white/45 transition-transform group-hover:translate-x-1">→</span>
                </div>
              </button>
            }
          </div>
        </section>

        <section class="border-y border-white/15 bg-white text-black py-20 sm:py-28">
          <div class="max-w-[88rem] mx-auto px-4 sm:px-8">
            <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
              <h2 class="max-w-3xl font-display font-bold text-[clamp(2.25rem,5vw,4.5rem)] leading-none tracking-[-0.035em]">Homes selected for how they feel to move through.</h2>
              <a routerLink="/explore" class="inline-flex min-h-11 items-center justify-center border border-black px-5 py-2.5 text-sm font-semibold hover:bg-black hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">View every property</a>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              @for (property of convex.activePods(); track property.id) {
                <app-pod-card [pod]="property"></app-pod-card>
              }
            </div>
          </div>
        </section>
      }
    </main>
  `
})
export class HomeComponent implements OnInit {
  public convex = inject(ConvexService);
  public positioning = RENTO_POSITIONING;
  public house: HouseProperty | undefined;
  public activeRoom: RoomNode | undefined;
  public activeRoomIndex = 0;

  public get heroRooms(): RoomNode[] {
    if (!this.house) return [];
    const arrivalIds = ['r_foyer', 'r_living', 'r_kitchen', 'r_master'];
    return arrivalIds.map(id => this.house!.rooms.find(room => room.id === id)).filter((room): room is RoomNode => Boolean(room));
  }

  ngOnInit(): void {
    this.house = this.convex.houses()[0];
    this.activeRoom = this.heroRooms[0] || this.house?.rooms[0];
  }

  selectRoom(roomId: string): void {
    const roomIndex = this.heroRooms.findIndex(room => room.id === roomId);
    if (roomIndex === -1) return;
    this.activeRoomIndex = roomIndex;
    this.activeRoom = this.heroRooms[roomIndex];
  }

  shortRoomName(room: RoomNode): string {
    return room.id === 'r_foyer' ? 'Front door' : room.id === 'r_living' ? 'Living room' : room.id === 'r_kitchen' ? 'Kitchen' : 'Primary suite';
  }
}
