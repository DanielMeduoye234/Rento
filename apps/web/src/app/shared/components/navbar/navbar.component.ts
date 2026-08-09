import { Component, HostListener, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule, Menu, X } from 'lucide-angular';
import { ConvexService } from '../../../core/services/convex-mock.service';
import { UserRole } from '@rento/shared';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, LucideAngularModule],
  template: `
    <header class="sticky top-0 z-50 glass-panel border-b border-white/10 px-4 lg:px-8 py-3.5 transition-all">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        
        <!-- Logo -->
        <a routerLink="/" class="flex items-center gap-3 group">
          <div class="w-9 h-9 rounded-[8px] border border-white/35 transition-colors group-hover:bg-white group-hover:text-black">
            <div class="w-full h-full flex items-center justify-center">
              <svg class="w-5 h-5 text-aurora-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>
          <div>
            <span class="font-display font-bold text-xl tracking-wider text-ivory-50 group-hover:text-aurora-400 transition-colors">RENTO</span>
            <span class="hidden sm:inline-block text-[10px] font-semibold text-white/50 ml-2 border-l border-white/15 pl-2">Room-first stays</span>
          </div>
        </a>

        <!-- Main Navigation Links -->
        <nav class="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10 text-sm font-medium">
          <a routerLink="/explore" routerLinkActive="bg-white/15 text-white" class="px-4 py-1.5 rounded-full text-white/80 hover:text-white transition-colors">Explore homes</a>
          <a routerLink="/experiences" routerLinkActive="bg-white/15 text-aurora-400" class="px-4 py-1.5 rounded-full text-white/80 hover:text-white transition-colors">Experiences</a>
          <a routerLink="/concierge" routerLinkActive="bg-white/15 text-aurora-400" class="px-4 py-1.5 rounded-full text-white/80 hover:text-white transition-colors flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-aurora-400 animate-pulse"></span>
            AI Concierge
          </a>
          <a routerLink="/how-it-works" routerLinkActive="bg-white/15 text-aurora-400" class="px-4 py-1.5 rounded-full text-white/80 hover:text-white transition-colors">How It Works</a>
        </nav>

        <button
          type="button"
          class="md:hidden grid h-11 w-11 place-items-center rounded-[10px] border border-white/20 bg-[#111] text-white transition-colors hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          [attr.aria-expanded]="mobileMenuOpen()"
          aria-controls="mobile-navigation"
          [attr.aria-label]="mobileMenuOpen() ? 'Close navigation menu' : 'Open navigation menu'"
          (click)="mobileMenuOpen.set(!mobileMenuOpen())">
          <lucide-icon [img]="mobileMenuOpen() ? closeIcon : menuIcon" [size]="20" aria-hidden="true"></lucide-icon>
        </button>

        <!-- Right Controls & Role Switcher -->
        <div class="hidden md:flex items-center gap-3">
          
          <!-- Role Selector Dropdown -->
          <div class="relative">
            <button type="button" (click)="roleMenuOpen.set(!roleMenuOpen())" [attr.aria-expanded]="roleMenuOpen()" aria-haspopup="menu" class="min-h-11 flex items-center gap-2 px-3 py-1.5 text-xs font-mono bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 text-white/90">
              <span class="w-2 h-2 rounded-full" [ngClass]="{
                'bg-blue-400': convex.currentRole() === 'guest',
                'bg-aurora-400': convex.currentRole() === 'customer',
                'bg-solar-400': convex.currentRole() === 'partner',
                'bg-purple-400': convex.currentRole() === 'admin'
              }"></span>
              <span class="hidden sm:inline capitalize">{{ convex.currentRole() }}</span>
              <svg class="w-3.5 h-3.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
            </button>
            
            @if (roleMenuOpen()) {
              <div role="menu" class="absolute right-0 mt-2 w-44 glass-card rounded-xl shadow-2xl py-1 z-50 motion-menu-enter">
              <div class="px-3 py-1.5 text-[10px] font-mono text-white/40 uppercase border-b border-white/10">Switch Demo Role</div>
              @for (r of roles; track r) {
                <button 
                  (click)="convex.setRole(r); roleMenuOpen.set(false)" 
                  class="w-full text-left px-3 py-2 text-xs hover:bg-white/10 flex items-center justify-between text-white/90 capitalize"
                  [class.text-aurora-400]="convex.currentRole() === r">
                  <span>{{ r }}</span>
                  @if (convex.currentRole() === r) {
                    <span class="text-[10px]">Active</span>
                  }
                </button>
              }
            </div>
            }
          </div>

          <!-- Role Navigation Link & Auth Actions -->
          @if (convex.currentRole() === 'customer') {
            <a routerLink="/account/overview" class="btn-primary text-xs flex items-center gap-2">
              <img [src]="convex.currentUser().avatar" class="w-5 h-5 rounded-full object-cover border border-white/30" [alt]="convex.currentUser().name" />
              <span class="hidden sm:inline">{{ convex.currentUser().name.split(' ')[0] }}</span>
              <span>Account</span>
            </a>
          } @else if (convex.currentRole() === 'partner') {
            <a routerLink="/partner/overview" class="btn-primary text-xs flex items-center gap-2 bg-gradient-to-r from-solar-500 to-solar-600 text-obsidian-950">
              <img [src]="convex.currentUser().avatar" class="w-5 h-5 rounded-full object-cover border border-black/30" [alt]="convex.currentUser().name" />
              <span>Partner Portal</span>
            </a>
          } @else if (convex.currentRole() === 'admin') {
            <a routerLink="/admin/overview" class="btn-primary text-xs flex items-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white">
              <img [src]="convex.currentUser().avatar" class="w-5 h-5 rounded-full object-cover border border-white/30" [alt]="convex.currentUser().name" />
              <span>Admin Panel</span>
            </a>
          } @else {
            <a routerLink="/auth/sign-in" class="btn-secondary text-xs">Sign In</a>
          }

          @if (convex.isAuthenticated()) {
            <button 
              type="button" 
              (click)="convex.signOut()" 
              title="Sign Out" 
              class="p-2 rounded-lg text-white/50 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all text-xs">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
            </button>
          }
        </div>

      </div>

      @if (mobileMenuOpen()) {
        <nav id="mobile-navigation" aria-label="Mobile navigation" class="absolute inset-x-0 top-full border-b border-white/10 bg-[#0b0b0b] px-4 py-4 shadow-[0_8px_8px_rgba(0,0,0,0.28)] motion-menu-enter md:hidden">
          <div class="mx-auto grid max-w-7xl gap-1">
            <a routerLink="/explore" routerLinkActive="bg-white text-black" (click)="closeMobileMenu()" class="min-h-11 rounded-[8px] px-3 py-2.5 text-sm font-semibold text-white/85 hover:bg-white/10">Explore homes</a>
            <a routerLink="/experiences" routerLinkActive="bg-white text-black" (click)="closeMobileMenu()" class="min-h-11 rounded-[8px] px-3 py-2.5 text-sm font-semibold text-white/85 hover:bg-white/10">Experiences</a>
            <a routerLink="/concierge" routerLinkActive="bg-white text-black" (click)="closeMobileMenu()" class="min-h-11 rounded-[8px] px-3 py-2.5 text-sm font-semibold text-white/85 hover:bg-white/10">AI Concierge</a>
            <a routerLink="/how-it-works" routerLinkActive="bg-white text-black" (click)="closeMobileMenu()" class="min-h-11 rounded-[8px] px-3 py-2.5 text-sm font-semibold text-white/85 hover:bg-white/10">How it works</a>

            <div class="my-2 border-t border-white/10"></div>

            @if (convex.currentRole() === 'customer') {
              <a routerLink="/account/overview" (click)="closeMobileMenu()" class="min-h-11 rounded-[8px] px-3 py-2.5 text-sm font-semibold text-white/85 hover:bg-white/10">Account</a>
            } @else if (convex.currentRole() === 'partner') {
              <a routerLink="/partner/overview" (click)="closeMobileMenu()" class="min-h-11 rounded-[8px] px-3 py-2.5 text-sm font-semibold text-white/85 hover:bg-white/10">Partner portal</a>
            } @else if (convex.currentRole() === 'admin') {
              <a routerLink="/admin/overview" (click)="closeMobileMenu()" class="min-h-11 rounded-[8px] px-3 py-2.5 text-sm font-semibold text-white/85 hover:bg-white/10">Admin panel</a>
            } @else {
              <a routerLink="/auth/sign-in" (click)="closeMobileMenu()" class="min-h-11 rounded-[8px] px-3 py-2.5 text-sm font-semibold text-white/85 hover:bg-white/10">Sign in</a>
            }

            <div class="grid grid-cols-2 gap-2 pt-2" role="group" aria-label="Demo role">
              @for (role of roles; track role) {
                <button type="button" (click)="setMobileRole(role)" class="min-h-11 rounded-[8px] border border-white/15 px-3 py-2 text-left text-xs font-semibold capitalize transition-colors hover:bg-white/10" [ngClass]="convex.currentRole() === role ? 'border-copper-400 bg-white text-black' : 'text-white/75'">
                  {{ role }}
                </button>
              }
            </div>

            @if (convex.isAuthenticated()) {
              <button type="button" (click)="convex.signOut(); closeMobileMenu()" class="mt-2 min-h-11 rounded-[8px] px-3 py-2 text-left text-sm font-semibold text-rose-300 hover:bg-rose-500/10">Sign out</button>
            }
          </div>
        </nav>
      }
    </header>
  `
})
export class NavbarComponent {
  public convex = inject(ConvexService);
  public roles: UserRole[] = ['guest', 'customer', 'partner', 'admin'];
  public roleMenuOpen = signal(false);
  public mobileMenuOpen = signal(false);
  public menuIcon = Menu;
  public closeIcon = X;

  @HostListener('document:keydown.escape')
  public closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  public setMobileRole(role: UserRole): void {
    this.convex.setRole(role);
    this.closeMobileMenu();
  }
}
