import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="bg-obsidian-950 border-t border-white/10 pt-16 pb-12 text-ivory-50/70 text-sm">
      <div class="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        <!-- Brand Column -->
        <div class="lg:col-span-2 space-y-4">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-xl bg-gradient-to-tr from-aurora-500 to-solar-500 p-0.5">
              <div class="w-full h-full bg-obsidian-950 rounded-[10px] flex items-center justify-center">
                <svg class="w-4 h-4 text-aurora-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
            </div>
            <span class="font-display font-bold text-2xl text-ivory-50 tracking-wider">RENTO</span>
          </div>
          
          <p class="text-sm text-white/60 leading-relaxed max-w-sm">
            Step inside exceptional short-stay homes before you book, with real room photography and connected spatial tours.
          </p>

          <div class="pt-2">
            <span class="text-xs font-mono text-aurora-400 uppercase tracking-wider bg-aurora-500/10 border border-aurora-500/20 px-3 py-1.5 rounded-full">
              Room-first property tours
            </span>
          </div>
        </div>

        <!-- Column 1: Properties -->
        <div class="space-y-3">
          <h4 class="font-display font-semibold text-white uppercase text-xs tracking-wider">Properties</h4>
          <ul class="space-y-2 text-sm">
            <li><a routerLink="/pods/obsidian-cliff-villa" class="hover:text-white transition-colors">Obsidian Cliff Villa</a></li>
            <li><a routerLink="/pods/aurora-glass-sanctuary" class="hover:text-white transition-colors">Aurora Glass Sanctuary</a></li>
            <li><a routerLink="/explore" class="hover:text-white transition-colors">Explore all properties</a></li>
            <li><a routerLink="/compare" class="hover:text-white transition-colors">Compare stays</a></li>
          </ul>
        </div>

        <!-- Column 2: Platform -->
        <div class="space-y-3">
          <h4 class="font-display font-semibold text-white uppercase text-xs tracking-wider">Platform</h4>
          <ul class="space-y-2 text-sm">
            <li><a routerLink="/concierge" class="hover:text-aurora-400 transition-colors">AI Concierge</a></li>
            <li><a routerLink="/trip-builder" class="hover:text-aurora-400 transition-colors">AI Trip Builder</a></li>
            <li><a routerLink="/become-a-partner" class="hover:text-aurora-400 transition-colors">Become a Host Partner</a></li>
            <li><a routerLink="/lab/3d" class="hover:text-aurora-400 transition-colors font-mono text-xs text-solar-400">3D Sandbox Lab</a></li>
            <li><a routerLink="/design-system" class="hover:text-aurora-400 transition-colors font-mono text-xs text-aurora-400">Design System</a></li>
          </ul>
        </div>

        <!-- Column 3: Trust & Legal -->
        <div class="space-y-3">
          <h4 class="font-display font-semibold text-white uppercase text-xs tracking-wider">Trust & Legal</h4>
          <ul class="space-y-2 text-sm">
            <li><a routerLink="/safety" class="hover:text-aurora-400 transition-colors">Safety Standards</a></li>
            <li><a routerLink="/pricing" class="hover:text-aurora-400 transition-colors">Pricing & Fees</a></li>
            <li><a routerLink="/legal/terms" class="hover:text-aurora-400 transition-colors">Terms of Service</a></li>
            <li><a routerLink="/legal/privacy" class="hover:text-aurora-400 transition-colors">Privacy Policy</a></li>
            <li><a routerLink="/legal/cancellation" class="hover:text-aurora-400 transition-colors">Cancellation Terms</a></li>
          </ul>
        </div>

      </div>

      <div class="max-w-7xl mx-auto px-4 lg:px-8 mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
        <div>© 2026 RENTO. All rights reserved.</div>
        <div class="font-mono text-white/50">Walk in before you check in.</div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
