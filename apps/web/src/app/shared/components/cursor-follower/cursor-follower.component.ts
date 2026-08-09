import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cursor-follower',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      class="fixed top-0 left-0 pointer-events-none z-50 transition-transform duration-75 ease-out hidden md:block"
      [style.transform]="'translate3d(' + (posX - 16) + 'px, ' + (posY - 16) + 'px, 0)'">
      <div 
        class="w-8 h-8 rounded-full border border-aurora-400/50 bg-aurora-500/10 backdrop-blur-[2px] transition-all duration-300"
        [class.scale-150]="isHovered"
        [class.border-aurora-400]="isHovered"
        [class.bg-aurora-400]="isHovered">
      </div>
    </div>

    <div 
      class="fixed top-0 left-0 pointer-events-none z-50 transition-transform duration-300 ease-out hidden md:block"
      [style.transform]="'translate3d(' + (posX - 3) + 'px, ' + (posY - 3) + 'px, 0)'">
      <div class="w-1.5 h-1.5 rounded-full bg-aurora-400 shadow-[0_0_10px_#10b981]"></div>
    </div>
  `
})
export class CursorFollowerComponent {
  public posX = -100;
  public posY = -100;
  public isHovered = false;

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent) {
    this.posX = e.clientX;
    this.posY = e.clientY;

    const target = e.target as HTMLElement;
    if (target) {
      const isInteractive = target.closest('a, button, input, select, textarea, .glass-card, [role="button"]');
      this.isHovered = !!isInteractive;
    }
  }
}
