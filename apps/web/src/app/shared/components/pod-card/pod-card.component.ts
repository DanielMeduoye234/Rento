import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PodProduct } from '@rento/shared';
import { ConvexService } from '../../../core/services/convex-mock.service';

@Component({
  selector: 'app-pod-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <article class="group flex h-full flex-col overflow-hidden bg-[#111] text-white border border-white/15 rounded-[10px]">
      <a [routerLink]="['/pods', pod.slug]" class="relative block h-64 overflow-hidden bg-[#171717] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white">
        @if (pod.media[0]; as cover) {
          <img class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" [src]="cover.url" [alt]="cover.alt" loading="lazy" />
        } @else {
          <div class="h-full w-full bg-[#171717]" role="img" [attr.aria-label]="pod.title + ' image unavailable'"></div>
        }
        <div class="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent"></div>
        <span class="absolute left-3 top-3 bg-black/80 px-2.5 py-1 text-[11px] font-semibold">{{ categoryLabel }}</span>
        <span class="absolute bottom-3 left-3 text-xs text-white/85">{{ pod.bedrooms }} bedrooms · {{ pod.bathrooms }} baths · {{ pod.capacity }} guests</span>
      </a>

      <div class="flex flex-1 flex-col justify-between p-5">
        <div>
          <div class="flex items-start justify-between gap-3">
            <div><p class="text-xs text-white/55">{{ pod.location.city }}, {{ pod.location.region }}</p><h3 class="mt-1 font-display text-xl font-bold tracking-[-0.025em]">{{ pod.title }}</h3></div>
            <button type="button" (click)="convex.toggleFavorite(pod.slug)" [attr.aria-label]="isFavorite() ? 'Remove from saved properties' : 'Save property'" class="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <span aria-hidden="true">{{ isFavorite() ? '♥' : '♡' }}</span>
            </button>
          </div>
          <p class="mt-3 line-clamp-2 text-sm leading-relaxed text-white/65">{{ pod.tagline }}</p>
        </div>

        <div class="mt-6 flex items-end justify-between gap-4 border-t border-white/15 pt-4">
          <div><p class="text-xs text-white/50">From</p><p class="mt-0.5 text-lg font-bold">USD {{ pod.pricing.nightlyRateCents / 100 }} <span class="text-xs font-normal text-white/55">/ night</span></p></div>
          <div class="flex gap-2"><a [routerLink]="['/pods', pod.slug, 'walkthrough']" class="btn-secondary px-3 py-2 text-xs">Tour rooms</a><a [routerLink]="['/pods', pod.slug]" class="btn-primary px-3 py-2 text-xs">View stay</a></div>
        </div>
      </div>
    </article>
  `
})
export class PodCardComponent {
  @Input({ required: true }) pod!: PodProduct;
  public convex = inject(ConvexService);

  public get categoryLabel(): string {
    return this.pod.category.split('-').map(word => word[0].toUpperCase() + word.slice(1)).join(' ');
  }

  public isFavorite(): boolean {
    return this.convex.userFavorites().has(this.pod.slug);
  }
}
