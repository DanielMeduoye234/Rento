import { Directive, ElementRef, Input, HostListener, OnInit } from '@angular/core';

@Directive({
  selector: '[appParallax]',
  standalone: true
})
export class ParallaxDirective implements OnInit {
  @Input() speed: number = 0.15; // Parallax speed multiplier
  @Input() direction: 'up' | 'down' = 'up';

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    this.el.nativeElement.style.willChange = 'transform';
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    const factor = this.direction === 'up' ? -1 : 1;
    const offsetY = scrollY * this.speed * factor;
    this.el.nativeElement.style.transform = `translate3d(0, ${offsetY}px, 0)`;
  }
}
