import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { CursorFollowerComponent } from './shared/components/cursor-follower/cursor-follower.component';
import { ConvexService } from './core/services/convex-mock.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent, FooterComponent, CursorFollowerComponent],
  template: `
    <div class="min-h-screen flex flex-col bg-obsidian-950 text-ivory-50 relative selection:bg-aurora-500">
      
      <!-- Interactive Liquid Cursor Follower -->
      <app-cursor-follower></app-cursor-follower>

      <!-- Global Navigation Header -->
      <app-navbar></app-navbar>

      <!-- Main Router Outlet Page View -->
      <main class="app-page-frame flex-grow min-w-0 pt-[65px]">
        <router-outlet></router-outlet>
      </main>

      <!-- Global Footer -->
      <app-footer></app-footer>

    </div>
  `
})
export class AppComponent {
  public convex = inject(ConvexService);
}
