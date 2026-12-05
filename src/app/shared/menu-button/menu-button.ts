import { Component, ElementRef, HostListener, model, viewChild } from '@angular/core';

/**
 * The narrow-screen navigation disclosure: a hamburger button that toggles a
 * consumer-provided panel. The panel markup and visibility rules belong to
 * the consumer; the button owns the state, the a11y wiring and the
 * hamburger/cross icon swap.
 */
@Component({
  selector: 'app-menu-button',
  templateUrl: './menu-button.html',
  styleUrl: './menu-button.scss',
})
export class MenuButton {
  open = model(false);

  private readonly trigger = viewChild<ElementRef<HTMLButtonElement>>('trigger');

  constructor(private host: ElementRef<HTMLElement>) {}

  toggle() {
    this.open.set(!this.open());
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.open()) {
      this.open.set(false);
      this.trigger()?.nativeElement.focus();
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as Node | null;
    if (!this.open() || !target || this.host.nativeElement.contains(target)) {
      return;
    }
    const navPanel = document.getElementById('site-nav');
    if (navPanel?.contains(target)) {
      return;
    }
    this.open.set(false);
  }
}
