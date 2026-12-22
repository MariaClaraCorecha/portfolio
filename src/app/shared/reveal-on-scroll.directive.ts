import { Directive, ElementRef, afterNextRender, inject } from '@angular/core';

@Directive({
  selector: '[appRevealOnScroll]',
  host: { class: 'reveal' },
})
export class RevealOnScrollDirective {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  constructor() {
    afterNextRender(() => {
      const element = this.elementRef.nativeElement;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            element.classList.add('revealed');
            observer.disconnect();
          }
        },
        // Based on the viewport, not on a share of the section: 15% of a very
        // tall section can exceed a small phone's screen and never be reached.
        { rootMargin: '0px 0px -15% 0px' },
      );
      observer.observe(element);
    });
  }
}
